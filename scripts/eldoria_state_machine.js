// ====================================================================
// Eldoria 状态机引擎 v1.6.2 (自动余韵推导 + 下一章条件预告引信 + 三态自由探索阀门 + 重生成精准回退)
// 特性：
// 1. 【自动余韵与条件式下一章预告】：in_afterglow 完全由脚本按 step>=max_step>0 自动推导，
//    不再占用 LLM 注意力；仅在余韵沉淀或固有沙盒章时自动解锁 next_chapter_anchor，其余情况为「未解锁」
// 2. 【三态自由探索开关】：点击按钮循环切换
//    🤖 AI主导（双向透传 AI 判断，余韵期支持 request_next_chapter / is_free_explore=false 双通道切章）
//    → 🍃 锁定自由探索（强制 is_free_explore=true，永不自动切章）
//    → ⚔️ 锁定主线（强制 is_free_explore=false，推满自动切章）
// 3. 【按钮实时状态显示】：按钮文案与配色实时反映当前档位及 AI 主导下的实时态，并防 DOM 重绘丢失
// 4. 【重生成/划卡/删楼自动回退】：监听 GENERATION_STARTED / MESSAGE_DELETED / MESSAGE_SWIPED，
//    从上一有效 AI 楼层幂等重算章节、进度与下一章预告引信，同时死守手动锁定档位不被冲刷
// 5. 【同步优先写入】：先同步更新 chatMetadata 内存变量再异步持久化，确保 Prompt 宏零延迟读取
// 6. 【进房防重放加固】：严格物理闭锁，历史消息渲染绝不触发切章
// ====================================================================

/**
 * 鲁棒性 JSON 清洗与宽松解析器 (容忍尾随逗号、注释、Python风格大小写)
 */
function safeParseMVU(rawJsonStr) {
    if (!rawJsonStr) return null;
    try {
        let clean = rawJsonStr.trim()
            .replace(/\/\/.*$/gm, '')                 // 去除单行注释
            .replace(/\/\*[\s\S]*?\*\//g, '')        // 去除块级注释
            .replace(/,\s*([}\]])/g, '$1')           // 修复尾随逗号
            .replace(/:\s*True\b/g, ': true')        // Python True 修复
            .replace(/:\s*False\b/g, ': false')      // Python False 修复
            .replace(/:\s*None\b/g, ': null')        // Python None 修复
            .replace(/'([^']+)'/g, '"$1"');          // 单引号转双引号

        const firstBrace = clean.indexOf('{');
        const lastBrace = clean.lastIndexOf('}');
        if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
            clean = clean.substring(firstBrace, lastBrace + 1);
        }
        return JSON.parse(clean);
    } catch (e) {
        console.warn('[Eldoria-MVU] 严格JSON解析失败，启动正则提取兜底:', e);
        const extractInt = (key) => {
            const m = rawJsonStr.match(new RegExp(`"${key}"\\s*:\\s*(\\d+)`));
            return m ? parseInt(m[1], 10) : undefined;
        };
        const extractBool = (key) => {
            const m = rawJsonStr.match(new RegExp(`"${key}"\\s*:\\s*(true|false|1|0)`, 'i'));
            if (!m) return undefined;
            const v = m[1].toLowerCase();
            return (v === 'true' || v === '1');
        };
        const fallback = {
            chapter: extractInt('chapter'),
            step: extractInt('step'),
            max_step: extractInt('max_step'),
            is_sandbox_chapter: extractBool('is_sandbox_chapter'),
            is_free_explore: extractBool('is_free_explore'),
            is_fina_alone: extractBool('is_fina_alone'),
            request_next_chapter: extractBool('request_next_chapter')
        };
        if (fallback.chapter !== undefined) return fallback;
        return null;
    }
}

function toBool(val) {
    return (val === true || val === 'true' || val === 1 || val === '1');
}

/**
 * 纯函数：根据章节属性与进度自动推导余韵沉淀状态（不再依赖 LLM 手填）
 */
function computeIsAfterglow(isSandbox, step, maxStep) {
    if (toBool(isSandbox)) return false;
    const s = parseInt(step, 10);
    const ms = parseInt(maxStep, 10);
    return !isNaN(ms) && ms > 0 && !isNaN(s) && s >= ms;
}

/**
 * 纯函数：条件式下一章预告引信（仅在余韵沉淀或固有沙盒章时解锁，其余为「未解锁」）
 */
function formatNextChapterAnchor(vars) {
    const chap = parseInt(vars && vars.chapter, 10);
    const isSandbox = toBool(vars && vars.is_sandbox_chapter);
    const isAfterglow = computeIsAfterglow(isSandbox, vars && vars.step, vars && vars.max_step);
    if ((isAfterglow || isSandbox) && !isNaN(chap) && chap > 0) {
        return `下一章：第${chap + 1}章（仅作时间节点与收束参考，切章前勿提前开演；完成收束准备切章时将 request_next_chapter 设为 true 或将 is_free_explore 设为 false）`;
    }
    return '未解锁';
}

/**
 * 规范化三态探索模式：'auto' | 'lock_free' | 'lock_main'
 */
function normalizeExploreMode(mode) {
    if (mode === 'lock_free' || mode === 'lock_main' || mode === 'auto') return mode;
    return 'auto';
}

function getNextExploreMode(currentMode) {
    const m = normalizeExploreMode(currentMode);
    if (m === 'auto') return 'lock_free';
    if (m === 'lock_free') return 'lock_main';
    return 'auto';
}

/**
 * 依据三态阀门决定生效的 is_free_explore 布尔值
 */
function resolveEffectiveFreeExplore(exploreMode, aiFreeExplore) {
    const m = normalizeExploreMode(exploreMode);
    if (m === 'lock_free') return true;
    if (m === 'lock_main') return false;
    return !!aiFreeExplore; // auto：双向透传 AI 自身判断
}

function getSTContext() {
    try {
        if (typeof SillyTavern !== 'undefined' && typeof SillyTavern.getContext === 'function') {
            return SillyTavern.getContext();
        }
        if (typeof getContext === 'function') {
            return getContext();
        }
    } catch (e) {
        console.warn('[Eldoria] getSTContext 异常:', e);
    }
    return null;
}

/**
 * 从单条消息文本中提取并解析 json:mvu 数据块
 */
function extractMVUFromMessage(msg) {
    if (!msg || msg.is_user || !msg.mes) return null;
    const mvuMatch =
        msg.mes.match(/```\s*(?:json)?(?::)?mvu\s*([\s\S]*?)\s*```/i) ||
        msg.mes.match(/<mvu>([\s\S]*?)<\/mvu>/i) ||
        msg.mes.match(/(?:json)?(?::)?mvu\s*(\{[\s\S]*?\})/i);
    if (!mvuMatch) return null;
    const parsed = safeParseMVU(mvuMatch[1]);
    if (!parsed || parsed.chapter === undefined) return null;
    return parsed;
}

/**
 * 纯函数：根据某楼层解析出的 aiData 与当前三态阀门，推导该楼层执行完毕后的目标状态
 * @param {object} aiData - 楼层内的 json:mvu 对象
 * @param {object} opts - { fallbackChapter, fallbackStep, exploreMode, fallbackFinaAlone }
 */
function computePostFloorState(aiData, opts = {}) {
    const aiChapter = parseInt(aiData.chapter, 10);
    const parsedStep = parseInt(aiData.step, 10);
    const parsedMax = parseInt(aiData.max_step, 10);

    const currentChapter = (!isNaN(aiChapter) && aiChapter > 0)
        ? aiChapter
        : ((!isNaN(opts.fallbackChapter) && opts.fallbackChapter > 0) ? opts.fallbackChapter : 1);

    const mode = normalizeExploreMode(opts.exploreMode);
    const isSandbox = toBool(aiData.is_sandbox_chapter);
    const requestNext = toBool(aiData.request_next_chapter);
    const aiFreeExplore = toBool(aiData.is_free_explore);
    const effectiveFreeExplore = resolveEffectiveFreeExplore(mode, aiFreeExplore);
    const effectiveFinaAlone = (aiData.is_fina_alone !== undefined)
        ? toBool(aiData.is_fina_alone)
        : !!opts.fallbackFinaAlone;

    // 判定 A：固有沙盒章节
    if (isSandbox) {
        if (requestNext) {
            return {
                eventType: 'sandbox_next',
                finishedChapter: currentChapter,
                parsedStep: 0,
                parsedMax: 0,
                vars: {
                    chapter: currentChapter + 1,
                    step: 0,
                    max_step: 0,
                    is_sandbox_chapter: false,
                    is_free_explore: mode === 'lock_free',
                    is_fina_alone: false,
                    in_afterglow: false,
                    eldoria_explore_mode: mode
                }
            };
        }
        return {
            eventType: 'sandbox_stay',
            finishedChapter: currentChapter,
            parsedStep: 0,
            parsedMax: 0,
            vars: {
                chapter: currentChapter,
                step: 0,
                max_step: 0,
                is_sandbox_chapter: true,
                is_free_explore: effectiveFreeExplore,
                is_fina_alone: effectiveFinaAlone,
                in_afterglow: false,
                eldoria_explore_mode: mode
            }
        };
    }

    // 判定 B：常规章节大纲推满（自动推导 isAfterglow），切入下一章
    // 非手动 lock_free 下：AI 将 is_free_explore 置回 false 或填 request_next_chapter: true 均触发切章
    const fallbackStep = (!isNaN(opts.fallbackStep) && opts.fallbackStep >= 0) ? opts.fallbackStep : 0;
    const finalStep = !isNaN(parsedStep) ? parsedStep : fallbackStep;
    const finalMax = !isNaN(parsedMax) ? parsedMax : 0;
    const isAfterglow = computeIsAfterglow(false, finalStep, finalMax);
    const isChapterCompleted = isAfterglow && (
        !effectiveFreeExplore ||
        (mode !== 'lock_free' && requestNext)
    );

    if (isChapterCompleted) {
        return {
            eventType: 'chapter_completed',
            finishedChapter: currentChapter,
            parsedStep: finalStep,
            parsedMax: finalMax,
            vars: {
                chapter: currentChapter + 1,
                step: 0,
                max_step: 0,
                is_sandbox_chapter: false,
                is_free_explore: false,
                is_fina_alone: false,
                in_afterglow: false,
                eldoria_explore_mode: mode
            }
        };
    }

    // 判定 C：常规章节步进（无论处于哪一档，step/max_step/in_afterglow 均如实自动记录）
    return {
        eventType: 'step_update',
        finishedChapter: currentChapter,
        parsedStep: finalStep,
        parsedMax: finalMax,
        vars: {
            chapter: currentChapter,
            step: finalStep,
            max_step: finalMax,
            is_sandbox_chapter: false,
            is_free_explore: effectiveFreeExplore,
            is_fina_alone: effectiveFinaAlone,
            in_afterglow: isAfterglow,
            eldoria_explore_mode: mode
        }
    };
}

/**
 * 从 chat[0..maxIdx] 逆向查找最近一条有效 AI 楼层并幂等推导出精确状态
 */
function deriveStateFromHistory(chat, maxIdx, exploreMode = 'auto') {
    if (!Array.isArray(chat) || chat.length === 0 || maxIdx < 0) return null;
    const start = Math.min(maxIdx, chat.length - 1);
    for (let i = start; i >= 0; i--) {
        const parsed = extractMVUFromMessage(chat[i]);
        if (parsed) {
            const result = computePostFloorState(parsed, {
                exploreMode: normalizeExploreMode(exploreMode),
                fallbackFinaAlone: false
            });
            return {
                sourceMsgIdx: i,
                aiData: parsed,
                result: result
            };
        }
    }
    return null;
}

// --------------------------------------------------------------------
// 0. 酒馆助手变量读写适配层 (全版本兼容 + 同步内存优先写入)
// --------------------------------------------------------------------
function getEldoriaVars() {
    const optChat = { type: 'chat' };
    try {
        if (typeof TavernHelper !== 'undefined' && typeof TavernHelper.getVariables === 'function') {
            const vars = TavernHelper.getVariables(optChat);
            if (vars && typeof vars === 'object' && Object.keys(vars).length > 0) return vars;
        }
        if (typeof getVariables === 'function') {
            const vars = getVariables(optChat);
            if (vars && typeof vars === 'object' && Object.keys(vars).length > 0) return vars;
        }
    } catch (e) {
        console.warn('[Eldoria] getVariables(chat) 异常:', e);
    }
    try {
        const context = getSTContext();
        if (context && context.chatMetadata && context.chatMetadata.variables) {
            return context.chatMetadata.variables;
        }
    } catch (e) {
        console.warn('[Eldoria] context.chatMetadata 读取异常:', e);
    }
    try {
        if (typeof TavernHelper !== 'undefined' && typeof TavernHelper.getVariables === 'function') {
            return TavernHelper.getVariables() || {};
        }
        if (typeof getVariables === 'function') {
            return getVariables() || {};
        }
    } catch (_) {}
    return {};
}

function formatFreeExploreStatus(val) {
    return toBool(val) ? '开启 (is_free_explore == true)' : '关闭 (is_free_explore == false)';
}

function formatFinaAloneStatus(val) {
    return toBool(val) ? '独处中 (is_fina_alone == true)' : '非独处 (is_fina_alone == false)';
}

function isSameEldoriaState(a, b) {
    if (!a || !b) return false;
    return (
        parseInt(a.chapter, 10) === parseInt(b.chapter, 10) &&
        parseInt(a.step, 10) === parseInt(b.step, 10) &&
        parseInt(a.max_step, 10) === parseInt(b.max_step, 10) &&
        toBool(a.is_sandbox_chapter) === toBool(b.is_sandbox_chapter) &&
        toBool(a.is_free_explore) === toBool(b.is_free_explore) &&
        toBool(a.is_fina_alone) === toBool(b.is_fina_alone) &&
        toBool(a.in_afterglow) === toBool(b.in_afterglow) &&
        normalizeExploreMode(a.eldoria_explore_mode) === normalizeExploreMode(b.eldoria_explore_mode)
    );
}

async function updateEldoriaVars(newVars) {
    try {
        const current = getEldoriaVars();
        const payload = { ...newVars };

        if (payload.is_free_explore !== undefined) {
            payload.free_explore_status = formatFreeExploreStatus(payload.is_free_explore);
        } else if (current.is_free_explore !== undefined && !payload.free_explore_status) {
            payload.free_explore_status = formatFreeExploreStatus(current.is_free_explore);
        }

        if (payload.is_fina_alone !== undefined) {
            payload.fina_alone_status = formatFinaAloneStatus(payload.is_fina_alone);
        } else if (current.is_fina_alone !== undefined && !payload.fina_alone_status) {
            payload.fina_alone_status = formatFinaAloneStatus(current.is_fina_alone);
        }

        if (payload.eldoria_explore_mode !== undefined) {
            payload.eldoria_explore_mode = normalizeExploreMode(payload.eldoria_explore_mode);
        } else if (!current.eldoria_explore_mode) {
            payload.eldoria_explore_mode = 'auto';
        }

        const merged = { ...current, ...payload };
        payload.in_afterglow = computeIsAfterglow(merged.is_sandbox_chapter, merged.step, merged.max_step);
        payload.next_chapter_anchor = formatNextChapterAnchor(merged);

        const optChat = { type: 'chat' };
        let updated = false;

        // 0. 【同步优先】立刻写入内存中的 context.chatMetadata.variables
        const context = getSTContext();
        try {
            if (context && context.chatMetadata) {
                context.chatMetadata.variables = { ...(context.chatMetadata.variables || {}), ...payload };
                updated = true;
            }
        } catch (e) {
            console.warn('[Eldoria] 同步写入内存 chatMetadata 异常:', e);
        }

        // 1. TavernHelper 写入 chat 会话作用域
        if (typeof TavernHelper !== 'undefined' && typeof TavernHelper.insertOrAssignVariables === 'function') {
            try {
                await TavernHelper.insertOrAssignVariables(payload, optChat);
                updated = true;
            } catch (e) {
                console.warn('[Eldoria] TavernHelper.insertOrAssignVariables(chat) 失败:', e);
            }
        } else if (typeof insertOrAssignVariables === 'function') {
            try {
                await insertOrAssignVariables(payload, optChat);
                updated = true;
            } catch (e) {
                console.warn('[Eldoria] insertOrAssignVariables(chat) 失败:', e);
            }
        } else if (typeof replaceVariables === 'function') {
            try {
                await replaceVariables({ ...current, ...payload }, optChat);
                updated = true;
            } catch (e) {
                console.warn('[Eldoria] replaceVariables(chat) 失败:', e);
            }
        }

        // 2. 持久化 SillyTavern 原生 chatMetadata
        try {
            if (context && context.chatMetadata) {
                context.chatMetadata.variables = { ...(context.chatMetadata.variables || {}), ...payload };
                if (typeof context.saveMetadata === 'function') {
                    await context.saveMetadata();
                }
                updated = true;
            }
        } catch (e) {
            console.warn('[Eldoria] 持久化 chatMetadata 异常:', e);
        }

        // 3. 同时更新脚本私有沙盒
        try {
            if (typeof TavernHelper !== 'undefined' && typeof TavernHelper.insertOrAssignVariables === 'function') {
                await TavernHelper.insertOrAssignVariables(payload);
            } else if (typeof insertOrAssignVariables === 'function') {
                await insertOrAssignVariables(payload);
            }
        } catch (_) {}

        if (!updated) {
            console.error('[Eldoria] 未能成功写入任何变量存储域');
        }
    } catch (e) {
        console.error('[Eldoria] 写入变量失败:', e);
        throw e;
    }
}

/**
 * 跨端弹窗通知（强制顶部居中 toast-top-center，避免手机底栏与软键盘遮挡）
 */
function notifyEldoria(type, message, title = 'Eldoria 状态机') {
    try {
        if (typeof toastr !== 'undefined' && typeof toastr[type] === 'function') {
            toastr[type](message, title, {
                timeOut: 5000,
                escapeHtml: false,
                positionClass: 'toast-top-center'
            });
            return;
        }
    } catch (e) {
        console.warn('[Eldoria-Notify] toastr 调用异常:', e);
    }
    try {
        const plainMsg = message.replace(/<br\s*\/?>/gi, '\n');
        alert(`【${title}】\n${plainMsg}`);
    } catch (_) {}
}


// --------------------------------------------------------------------
// 1. 三态开关按钮实时渲染器 (官方 replaceScriptButtons API + 父窗口 .qr--button 配色)
// --------------------------------------------------------------------
const EXPLORE_BTN_ALL_NAMES = [
    '自由探索',
    '🤖 AI主导·主线',
    '🤖 AI主导·探索',
    '🍃 锁定自由探索',
    '⚔️ 锁定主线'
];

function getModeDisplayMeta(mode, effectiveIsFree) {
    const m = normalizeExploreMode(mode);
    const isFree = toBool(effectiveIsFree);
    if (m === 'lock_free') {
        return {
            label: '🍃 锁定自由探索',
            bg: '#2e7d32',
            color: '#ffffff',
            shadow: '0 0 10px rgba(76, 175, 80, 0.85)',
            border: '1px solid #81c784',
            title: '【锁定自由探索】强制 is_free_explore=true，暂停自动切章。点击切换为：锁定主线',
            statusText: '🍃 锁定自由探索（强制 true）'
        };
    }
    if (m === 'lock_main') {
        return {
            label: '⚔️ 锁定主线',
            bg: '#1565c0',
            color: '#ffffff',
            shadow: '0 0 10px rgba(33, 150, 243, 0.85)',
            border: '1px solid #64b5f6',
            title: '【锁定主线】强制 is_free_explore=false，推满自动切章。点击切换为：AI主导',
            statusText: '⚔️ 锁定主线（强制 false）'
        };
    }
    if (isFree) {
        return {
            label: '🤖 AI主导·探索',
            bg: '#264653',
            color: '#e0fbfc',
            shadow: '0 0 6px rgba(42, 157, 143, 0.65)',
            border: '1px solid #2a9d8f',
            title: '【AI主导】当前由AI自主判断（此刻：自由探索中）。点击切换为：锁定自由探索',
            statusText: '🤖 AI主导（当前实时态：自由探索）'
        };
    }
    return {
        label: '🤖 AI主导·主线',
        bg: '',
        color: '',
        shadow: '',
        border: '',
        title: '【AI主导】当前由AI自主判断（此刻：主线推进中）。点击切换为：锁定自由探索',
        statusText: '🤖 AI主导（当前实时态：主线推进）'
    };
}

function getParentDocs() {
    const docs = [];
    try {
        if (typeof window !== 'undefined' && window.parent && window.parent !== window && window.parent.document) {
            docs.push(window.parent.document);
        }
    } catch (_) {}
    try {
        if (typeof document !== 'undefined' && document) {
            docs.push(document);
        }
    } catch (_) {}
    return docs;
}

/**
 * 在酒馆父窗口的 .TH--qr--bar / .qr--button 中为当前三态按钮附加高亮配色
 */
function styleExploreQrButton(meta) {
    try {
        const docs = getParentDocs();
        for (const doc of docs) {
            if (!doc || typeof doc.querySelectorAll !== 'function') continue;
            const nodes = doc.querySelectorAll('.TH--qr--bar .qr--button, .qr--buttons .qr--button, .qr--button, .tavern_helper_btn');
            for (const el of nodes) {
                const txt = (el.textContent || el.innerText || '').trim();
                if (!EXPLORE_BTN_ALL_NAMES.includes(txt)) continue;
                if (meta.bg) {
                    el.style.setProperty('background', meta.bg, 'important');
                } else {
                    el.style.removeProperty('background');
                }
                if (meta.color) {
                    el.style.setProperty('color', meta.color, 'important');
                } else {
                    el.style.removeProperty('color');
                }
                if (meta.shadow) {
                    el.style.setProperty('box-shadow', meta.shadow, 'important');
                } else {
                    el.style.removeProperty('box-shadow');
                }
                if (meta.border) {
                    el.style.setProperty('border', meta.border, 'important');
                } else {
                    el.style.removeProperty('border');
                }
                el.title = meta.title;
            }
        }
    } catch (e) {
        console.warn('[Eldoria-Toggle] 父窗口按钮配色失败:', e);
    }
}

/**
 * 动态刷新三态按钮外观：
 * 1) 优先调用酒馆助手官方 API replaceScriptButtons 实时更新原生按钮文字（100% 穿透 iframe 且不惧 Vue 重绘）
 * 2) 同步给父窗口的 .qr--button 附加配色高亮
 */
function updateExploreButtonUI(mode, effectiveIsFree) {
    try {
        const vars = getEldoriaVars();
        const m = normalizeExploreMode(mode !== undefined ? mode : vars.eldoria_explore_mode);
        const isFree = effectiveIsFree !== undefined
            ? toBool(effectiveIsFree)
            : resolveEffectiveFreeExplore(m, toBool(vars.is_free_explore));
        const meta = getModeDisplayMeta(m, isFree);

        const replaceFn = (typeof replaceScriptButtons === 'function')
            ? replaceScriptButtons
            : (typeof TavernHelper !== 'undefined' && typeof TavernHelper.replaceScriptButtons === 'function'
                ? TavernHelper.replaceScriptButtons
                : null);

        const getFn = (typeof getScriptButtons === 'function')
            ? getScriptButtons
            : (typeof TavernHelper !== 'undefined' && typeof TavernHelper.getScriptButtons === 'function'
                ? TavernHelper.getScriptButtons
                : null);

        if (replaceFn) {
            const currentBtns = getFn ? getFn() : [];
            const firstBtn = Array.isArray(currentBtns) && currentBtns.length > 0 ? currentBtns[0] : null;
            if (!firstBtn || firstBtn.name !== meta.label) {
                replaceFn([
                    { name: meta.label, visible: true },
                    { name: '状态查询', visible: true },
                    { name: '加载变量', visible: true },
                    { name: '进入下一章', visible: true }
                ]);
            }
        }

        // 立刻配色 + 等待 Vue 完成 DOM 刷新后再补染一次
        styleExploreQrButton(meta);
        setTimeout(() => styleExploreQrButton(meta), 80);
        setTimeout(() => styleExploreQrButton(meta), 300);
    } catch (e) {
        console.warn('[Eldoria-Toggle] 更新按钮外观失败:', e);
    }
}

async function handleExploreModeToggle() {
    try {
        const vars = getEldoriaVars();
        const currentMode = normalizeExploreMode(vars.eldoria_explore_mode);
        const nextMode = getNextExploreMode(currentMode);

        let nextIsFree = toBool(vars.is_free_explore);
        if (nextMode === 'lock_free') {
            nextIsFree = true;
        } else if (nextMode === 'lock_main') {
            nextIsFree = false;
        } else {
            nextIsFree = false;
        }

        await updateEldoriaVars({
            eldoria_explore_mode: nextMode,
            is_free_explore: nextIsFree
        });
        updateExploreButtonUI(nextMode, nextIsFree);

        if (nextMode === 'lock_free') {
            notifyEldoria('success', '【🍃 锁定自由探索】<br/>已强制开启自由探索并暂停自动切章，AI 无法覆盖。', 'Eldoria 模式切换');
        } else if (nextMode === 'lock_main') {
            notifyEldoria('info', '【⚔️ 锁定主线】<br/>已强制主线推进，大纲走满后自动切章，AI 无法覆盖。', 'Eldoria 模式切换');
        } else {
            notifyEldoria('info', '【🤖 AI主导】<br/>已交由 AI 根据剧情自主切换主线与自由探索。', 'Eldoria 模式切换');
        }
    } catch (err) {
        console.error('[Eldoria-Button] 切换三态模式失败:', err);
        notifyEldoria('error', '模式切换异常: ' + (err.message || err));
    }
}

if (typeof getButtonEvent === 'function' && typeof eventOn === 'function') {
    // 🔘 按钮一：【自由探索】绑定全部 5 个可能显示的动态名称，确保任意态下点击都触发切换
    for (const btnName of EXPLORE_BTN_ALL_NAMES) {
        eventOn(getButtonEvent(btnName), handleExploreModeToggle);
    }

    // 🔘 按钮二：【状态查询】（弹出 Toastr 卡片查看当前进度与三态模式）
    eventOn(getButtonEvent('状态查询'), async () => {
        try {
            const vars = getEldoriaVars();
            const c = vars.chapter || 1;
            const s = vars.step || 0;
            const ms = vars.max_step || 0;
            const mode = normalizeExploreMode(vars.eldoria_explore_mode);
            const isFree = toBool(vars.is_free_explore);
            const meta = getModeDisplayMeta(mode, isFree);
            const sb = toBool(vars.is_sandbox_chapter) ? '🗺️ 固有沙盒漫游' : '常规章节';
            const nextAnchor = formatNextChapterAnchor(vars);
            const nextStatus = nextAnchor === '未解锁' ? '未解锁' : `已解锁（第 ${parseInt(c, 10) + 1} 章）`;

            notifyEldoria(
                'info',
                `【当前章节】：第 ${c} 章<br/>` +
                `【大纲进度】：第 ${s} / ${ms} 条<br/>` +
                `【探索阀门】：${meta.statusText}<br/>` +
                `【章节属性】：${sb}<br/>` +
                `【下一章预告】：${nextStatus}`,
                'Eldoria 实时状态卡'
            );
            updateExploreButtonUI(mode, isFree);
        } catch (err) {
            console.error('[Eldoria-Button] 状态查询失败:', err);
        }
    });

    // 🔘 按钮三：【加载变量】（一键扫描近期楼层，自动提取并同步最新 mvu 变量）
    eventOn(getButtonEvent('加载变量'), async () => {
        try {
            const context = getSTContext();
            const chat = (context && Array.isArray(context.chat)) ? context.chat : [];
            const currentVars = getEldoriaVars();
            const currentMode = normalizeExploreMode(currentVars.eldoria_explore_mode);

            const derived = deriveStateFromHistory(chat, chat.length - 1, currentMode);

            if (!derived) {
                const defaultChap = currentVars.chapter || 1;
                const inputChap = prompt('【Eldoria 变量初始化】\n未能从近期消息中扫描到 mvu 状态块。\n请输入您当前正游玩的章节物理编号（纯数字）：', defaultChap);
                if (inputChap === null) return;

                const chapterNum = parseInt(inputChap.trim(), 10);
                if (isNaN(chapterNum) || chapterNum <= 0) {
                    notifyEldoria('error', '输入的章节编号必须是大于0的纯数字！', 'Eldoria 状态机');
                    return;
                }

                const fallbackVars = {
                    chapter: chapterNum,
                    step: 0,
                    max_step: 0,
                    is_sandbox_chapter: false,
                    is_free_explore: currentMode === 'lock_free',
                    is_fina_alone: false,
                    in_afterglow: false,
                    eldoria_explore_mode: currentMode
                };

                await updateEldoriaVars(fallbackVars);
                updateExploreButtonUI(currentMode, fallbackVars.is_free_explore);
                notifyEldoria('success', `未能检测到历史状态，已手动初始化至第 ${chapterNum} 章！<br/>各状态已归零重置。`, 'Eldoria 状态机');
                return;
            }

            const newVars = derived.result.vars;
            await updateEldoriaVars(newVars);
            updateExploreButtonUI(newVars.eldoria_explore_mode, newVars.is_free_explore);
            const meta = getModeDisplayMeta(newVars.eldoria_explore_mode, newVars.is_free_explore);

            notifyEldoria(
                'success',
                `成功从第 ${derived.sourceMsgIdx + 1} 楼恢复变量！<br/>` +
                `【当前章节】：第 ${newVars.chapter} 章<br/>` +
                `【大纲进度】：第 ${newVars.step} / ${newVars.max_step} 条<br/>` +
                `【探索阀门】：${meta.statusText}`,
                'Eldoria 状态机'
            );
            console.log(`[Eldoria-Button] >>> 成功从第 ${derived.sourceMsgIdx + 1} 楼加载变量:`, newVars);
        } catch (err) {
            console.error('[Eldoria-Button] 加载变量失败:', err);
            notifyEldoria('error', '加载变量失败: ' + (err.message || err), 'Eldoria 状态机');
        }
    });

    // 🔘 按钮四：【进入下一章】（手动确认物理切章）
    eventOn(getButtonEvent('进入下一章'), async () => {
        try {
            const vars = getEldoriaVars();
            const prevChapter = parseInt(vars.chapter || 1, 10);
            const nextChapter = prevChapter + 1;
            const currentMode = normalizeExploreMode(vars.eldoria_explore_mode);
            const nextIsFree = currentMode === 'lock_free';

            await updateEldoriaVars({
                chapter: nextChapter,
                step: 0,
                max_step: 0,
                is_sandbox_chapter: false,
                is_free_explore: nextIsFree,
                is_fina_alone: false,
                in_afterglow: false,
                eldoria_explore_mode: currentMode
            });

            updateExploreButtonUI(currentMode, nextIsFree);
            notifyEldoria('success', `已成功流转至第 ${nextChapter} 章！世界书已切换。`, 'Eldoria 状态机');
            console.log(`[Eldoria-Button] >>> 手动切章成功: 第 ${nextChapter} 章`);
        } catch (err) {
            console.error('[Eldoria-Button] 手动切章失败:', err);
            notifyEldoria('error', '切章失败: ' + (err.message || err), 'Eldoria 状态机');
        }
    });
}


// --------------------------------------------------------------------
// 2. 会话生命周期守护 & 通用回退同步引擎
// --------------------------------------------------------------------
let isChatReady = false;
let lastProcessedFingerprint = '';

function bindSTEvent(eventKey, fallbackName, handler) {
    const evtName = (typeof tavern_events !== 'undefined' && tavern_events[eventKey])
        ? tavern_events[eventKey]
        : (typeof event_types !== 'undefined' && event_types[eventKey] ? event_types[eventKey] : fallbackName);
    if (typeof eventOn === 'function') {
        eventOn(evtName, handler);
    } else if (typeof eventSource !== 'undefined' && typeof eventSource.on === 'function') {
        eventSource.on(evtName, handler);
    }
}

/**
 * 将状态精准同步/回退到 chat[0..maxIdx] 范围内最近一条含 mvu 的有效 AI 楼层
 */
async function syncStateToFloor(maxIdx, reason, silentIfUnchanged = true) {
    try {
        const context = getSTContext();
        if (!context || !Array.isArray(context.chat) || context.chat.length === 0) return;

        const currentVars = getEldoriaVars();
        const currentMode = normalizeExploreMode(currentVars.eldoria_explore_mode);
        const derived = deriveStateFromHistory(context.chat, maxIdx, currentMode);
        if (!derived) return;

        const targetVars = derived.result.vars;
        const changed = !isSameEldoriaState(currentVars, targetVars);

        if (reason === 'regenerate' || reason === 'swipe' || reason === 'delete') {
            lastProcessedFingerprint = '';
        }

        if (!changed && silentIfUnchanged) {
            updateExploreButtonUI(currentMode, targetVars.is_free_explore);
            return;
        }

        await updateEldoriaVars(targetVars);
        updateExploreButtonUI(targetVars.eldoria_explore_mode, targetVars.is_free_explore);

        const reasonMap = {
            regenerate: '重生成回退',
            swipe: '划卡重生成回退',
            swipe_switch: '切换回复同步',
            delete: '删楼回退'
        };
        const label = reasonMap[reason] || '状态回退';
        notifyEldoria(
            'info',
            `【${label}】已对齐至第 ${derived.sourceMsgIdx + 1} 楼节点<br/>` +
            `当前章节：第 ${targetVars.chapter} 章 ｜ 进度：${targetVars.step} / ${targetVars.max_step}`,
            'Eldoria 状态机'
        );
        console.log(`[Eldoria-Rollback] (${reason}) -> 锚定第 ${derived.sourceMsgIdx + 1} 楼:`, targetVars);
    } catch (e) {
        console.error(`[Eldoria-Rollback] (${reason}) 异常:`, e);
    }
}

function markCurrentChatAsReady() {
    try {
        const context = getSTContext();
        if (context && context.chat && context.chat.length > 0) {
            const lastMsg = context.chat[context.chat.length - 1];
            if (lastMsg) {
                lastProcessedFingerprint = `${context.chat.length - 1}_${lastMsg.swipe_id || 0}_${(lastMsg.mes || '').length}`;
            }
        }
        isChatReady = true;
        const vars = getEldoriaVars();
        const mode = normalizeExploreMode(vars.eldoria_explore_mode);
        const isFe = resolveEffectiveFreeExplore(mode, toBool(vars.is_free_explore));
        const isFa = toBool(vars.is_fina_alone);
        updateExploreButtonUI(mode, isFe);
        const expectedNextAnchor = formatNextChapterAnchor(vars);
        const expectedAfterglow = computeIsAfterglow(vars.is_sandbox_chapter, vars.step, vars.max_step);
        if (
            !vars.free_explore_status ||
            !vars.fina_alone_status ||
            !vars.eldoria_explore_mode ||
            vars.next_chapter_anchor !== expectedNextAnchor ||
            toBool(vars.in_afterglow) !== expectedAfterglow
        ) {
            updateEldoriaVars({
                eldoria_explore_mode: mode,
                is_free_explore: isFe,
                is_fina_alone: isFa,
                in_afterglow: expectedAfterglow,
                next_chapter_anchor: expectedNextAnchor
            });
        }
    } catch (e) {
        console.warn('[Eldoria-Lifecycle] markCurrentChatAsReady 异常:', e);
    }
}

bindSTEvent('CHAT_COMPLETED', 'chat_completed', () => {
    setTimeout(markCurrentChatAsReady, 300);
});
bindSTEvent('CHAT_CHANGED', 'chat_changed', () => {
    isChatReady = false;
    lastProcessedFingerprint = '';
    setTimeout(() => updateExploreButtonUI(), 500);
});

setTimeout(markCurrentChatAsReady, 1200);


// --------------------------------------------------------------------
// 3. 重生成 / 划卡 / 删楼 自动回退守卫
// --------------------------------------------------------------------
bindSTEvent('GENERATION_STARTED', 'generation_started', async (type, _options, dryRun) => {
    if (dryRun) return;
    if (type !== 'regenerate' && type !== 'swipe') return;

    const context = getSTContext();
    if (!context || !Array.isArray(context.chat) || context.chat.length === 0) return;

    const lastIdx = context.chat.length - 1;
    const lastMsg = context.chat[lastIdx];
    const rollbackUpTo = (lastMsg && !lastMsg.is_user) ? (lastIdx - 1) : lastIdx;
    await syncStateToFloor(rollbackUpTo, type, true);
});

bindSTEvent('MESSAGE_DELETED', 'message_deleted', async () => {
    if (!isChatReady) return;
    const context = getSTContext();
    if (!context || !Array.isArray(context.chat) || context.chat.length === 0) return;
    await syncStateToFloor(context.chat.length - 1, 'delete', true);
});

bindSTEvent('MESSAGE_SWIPED', 'message_swiped', async (mesId) => {
    if (!isChatReady) return;
    const context = getSTContext();
    if (!context || !Array.isArray(context.chat) || context.chat.length === 0) return;
    const lastIdx = context.chat.length - 1;
    if (typeof mesId === 'number' && mesId !== lastIdx) return;

    const lastMsg = context.chat[lastIdx];
    if (lastMsg) {
        lastProcessedFingerprint = `${lastIdx}_${lastMsg.swipe_id || 0}_${(lastMsg.mes || '').length}`;
    }
    await syncStateToFloor(lastIdx, 'swipe_switch', true);
});


// --------------------------------------------------------------------
// 4. 消息生成监听 (AI 回复渲染完毕后的幂等解析与三态阀门结算)
// --------------------------------------------------------------------
async function onEldoriaMessageRendered(messageId) {
    try {
        if (!isChatReady) {
            return;
        }

        const context = getSTContext();
        if (!context || !context.chat || context.chat.length === 0) return;

        const chat = context.chat;
        const msgIdx = (typeof messageId === 'number' && messageId >= 0 && messageId < chat.length)
            ? messageId
            : (chat.length - 1);
        if (msgIdx !== chat.length - 1) {
            return;
        }

        const lastMsg = chat[msgIdx];
        if (!lastMsg || lastMsg.is_user) return;

        const currentFingerprint = `${msgIdx}_${lastMsg.swipe_id || 0}_${(lastMsg.mes || '').length}`;
        if (currentFingerprint === lastProcessedFingerprint) {
            return;
        }

        const aiData = extractMVUFromMessage(lastMsg);
        if (!aiData) {
            console.warn('[Eldoria-MVU] 本楼未检测到有效 json:mvu 块，状态保持不变');
            return;
        }

        lastProcessedFingerprint = currentFingerprint;

        const vars = getEldoriaVars();
        const currentMode = normalizeExploreMode(vars.eldoria_explore_mode);

        const prevDerived = deriveStateFromHistory(chat, msgIdx - 1, currentMode);
        const baseVars = prevDerived ? prevDerived.result.vars : vars;

        const outcome = computePostFloorState(aiData, {
            fallbackChapter: parseInt(baseVars.chapter, 10) || 1,
            fallbackStep: parseInt(baseVars.step, 10) || 0,
            exploreMode: currentMode,
            fallbackFinaAlone: toBool(baseVars.is_fina_alone)
        });

        await updateEldoriaVars(outcome.vars);
        updateExploreButtonUI(outcome.vars.eldoria_explore_mode, outcome.vars.is_free_explore);

        if (outcome.eventType === 'sandbox_next') {
            notifyEldoria('success', `离开自由探索区域，正式进入第 ${outcome.vars.chapter} 章！`, 'Eldoria 状态机');
            console.log(`[Eldoria-MVU] >>> 沙盒漫游结束，物理晋升至第 ${outcome.vars.chapter} 章`);
        } else if (outcome.eventType === 'sandbox_stay') {
            console.log(`[Eldoria-MVU] 当前处于固有沙盒章节（第${outcome.vars.chapter}章），保持漫游。`);
        } else if (outcome.eventType === 'chapter_completed') {
            notifyEldoria(
                'success',
                `第 ${outcome.finishedChapter} 章圆满完结（进度 ${outcome.parsedStep}/${outcome.parsedMax}）！已自动流转至第 ${outcome.vars.chapter} 章`,
                'Eldoria 状态机'
            );
            console.log(`[Eldoria-MVU] >>> 第 ${outcome.finishedChapter} 章大纲触顶(${outcome.parsedStep}/${outcome.parsedMax})，晋级: 第 ${outcome.vars.chapter} 章`);
        } else {
            console.log(`[Eldoria-MVU] 状态同步: 第${outcome.vars.chapter}章 | 进度:${outcome.vars.step}/${outcome.vars.max_step} | 模式:${outcome.vars.eldoria_explore_mode} | 探索:${outcome.vars.is_free_explore}`);
        }
    } catch (err) {
        console.error('[Eldoria-MVU] 运行出错:', err);
    }
}

bindSTEvent('CHARACTER_MESSAGE_RENDERED', 'character_message_rendered', onEldoriaMessageRendered);
