// ====================================================================
// Eldoria 状态机引擎 v1.9.0 (精简版)
// (自动余韵推导 + 下一章剧本按2/3进度门控预载 + 纯AI主导探索切换 + 快捷跳转楼层
//  + 重生成精准回退 + 菲娜允许/不允许插入机械锁 + 本地精确ID/大类双级归类与全历史双层正交期望比调权
//  + 静默防重(零历史列表注入) + 森林静默双二次方危险状态机 + 切聊天自愈就绪)
// ====================================================================

// <<<ELDORIA_NSFW_POOL_START>>>
const ELDORIA_NSFW_POOL = {
  "version": "6.0.0",
  "description": "Eldoria 真随机情趣玩法洗牌池 v6.0（本地精确ID/大类双级归类 + 全历史双层正交期望比动态调权 + 封顶防死锁 + 极简短期防连击 + 静默防重不向AI暴露历史）",
  "shuffle_rules": {
    "history_mode": "full",
    "cat_smooth_alpha": 2.0,
    "cat_balance_power": 1.8,
    "cat_mult_min": 0.12,
    "cat_mult_max": 2.8,
    "item_smooth_beta": 0.6,
    "item_balance_power": 1.8,
    "item_mult_min": 0.12,
    "item_mult_max": 3.5,
    "item_zero_bonus": 1.4,
    "item_cooldown_recent": 6,
    "short_cat_last1_mult": 0.04,
    "short_cat_last2_mult": 0.25,
    "avoid_same_category_in_row": true,
    "non_penetrative_candidates": 3,
    "penetrative_position_candidates": 4,
    "penetrative_detour_candidates": 1,
    "multi_candidates": 3
  },
  "tier2_non_penetrative": [
    {
      "id": "t2_foot_sit_double",
      "name": "面对面坐姿（丝袜/裸足）双足足交",
      "category": "foot",
      "unlocked_only": false,
      "scene_fit": [
        "室内",
        "坐姿",
        "床榻",
        "沙发"
      ],
      "desc": "两人面对面坐椅或床沿，女方双脚伸向对面用足弓夹住肉棒上下缓慢套弄",
      "weight": 0.55
    },
    {
      "id": "t2_foot_toes_sole",
      "name": "（丝袜/裸足）脚趾夹搓与脚心磨蹭龟头",
      "category": "foot",
      "unlocked_only": false,
      "scene_fit": [
        "室内",
        "坐姿",
        "床榻",
        "沙发"
      ],
      "desc": "用灵活脚趾夹住柱身与龟头轻轻搓弄，脚心贴着顶端打圈按压",
      "weight": 0.45
    },
    {
      "id": "t2_foot_under_table",
      "name": "桌下盲区（单脚/双脚）（丝袜/裸足）踩弄",
      "category": "foot",
      "unlocked_only": false,
      "scene_fit": [
        "坐姿",
        "桌下",
        "会议室",
        "图书室"
      ],
      "desc": "桌面上神色如常，桌下抬起单脚或双脚探入解开的裤口直接踩碾搓弄",
      "weight": 0.55
    },
    {
      "id": "t2_foot_lap_kiss",
      "name": "搭膝主导（丝袜/裸足）足交与吻足背",
      "category": "foot",
      "unlocked_only": false,
      "scene_fit": [
        "室内",
        "坐姿",
        "书房",
        "床榻"
      ],
      "desc": "女方把脚搭在男方膝上主导快慢节奏，任由对方捧着脚踝边轻吻足背边承受足交",
      "weight": 0.45
    },
    {
      "id": "t2_foot_sit_top_man_lying",
      "name": "女坐男躺上位（丝袜/裸足）足交",
      "category": "foot",
      "unlocked_only": false,
      "scene_fit": [
        "床榻",
        "沙发",
        "室内"
      ],
      "desc": "男方仰躺下方，女方坐在床沿或沙发居高临下用双脚踩揉男方小腹与肉棒",
      "weight": 0.55
    },
    {
      "id": "t2_foot_reverse",
      "name": "反向（丝袜/裸足）足交",
      "category": "foot",
      "unlocked_only": true,
      "scene_fit": [
        "床榻",
        "沙发",
        "室内"
      ],
      "desc": "女方背对男方坐靠或俯趴，向后伸出双脚用脚底与足弓反向踩蹭男方胯间",
      "weight": 0.95
    },
    {
      "id": "t2_foot_wall_stand",
      "name": "靠墙站立单脚（丝袜/裸足）踩揉",
      "category": "foot",
      "unlocked_only": true,
      "scene_fit": [
        "室内",
        "站立",
        "靠墙",
        "门后"
      ],
      "desc": "女方单手扶墙稳住身子，抬起一只脚贴住掏出的肉棒轻踩磨蹭",
      "weight": 0.85
    },
    {
      "id": "t2_foot_trampling",
      "name": "女方站立（丝袜/裸足）踩踏足交",
      "category": "foot",
      "unlocked_only": false,
      "scene_fit": [
        "室内",
        "床榻",
        "软垫",
        "书房"
      ],
      "desc": "男方仰躺下方，女方站立居高临下以单脚或双脚脚心轻踩揉搓男方胯间，把控力度带来强烈支配与羞耻快感",
      "weight": 0.55
    },
    {
      "id": "t2_foot_ankle_cross",
      "name": "（丝袜/裸足）脚踝交叉套弄",
      "category": "foot",
      "unlocked_only": false,
      "scene_fit": [
        "床榻",
        "沙发",
        "室内",
        "软垫"
      ],
      "desc": "女方将双脚脚踝交叉叠成紧致夹口，把肉棒夹在两只交错的脚踝与足背间上下套弄",
      "weight": 0.45
    },
    {
      "id": "t2_foot_crossed_legs",
      "name": "翘二郎腿单脚（丝袜/裸足）足交",
      "category": "foot",
      "unlocked_only": false,
      "scene_fit": [
        "室内",
        "坐姿",
        "书房",
        "沙发"
      ],
      "desc": "女方优雅翘起二郎腿坐靠，单脚悬空垂下用足弓与脚尖顺着男方胯间轻慢勾蹭套弄",
      "weight": 0.5
    },
    {
      "id": "t2_foot_side_recline",
      "name": "侧卧单手托腮单脚（丝袜/裸足）足交",
      "category": "foot",
      "unlocked_only": false,
      "scene_fit": [
        "床榻",
        "软垫",
        "沙发",
        "室内"
      ],
      "desc": "女方单手托腮慵懒侧卧，抬起上方一条长腿用单脚脚心与脚趾贴着肉棒悠然踩揉",
      "weight": 0.45
    },
    {
      "id": "t2_thigh_side_rub",
      "name": "侧卧（前/后方）（丝袜/裸腿）股交",
      "category": "thigh_butt",
      "unlocked_only": false,
      "scene_fit": [
        "床榻",
        "软垫",
        "睡袋"
      ],
      "desc": "两人面对面或背对侧卧，将肉棒夹进女方并拢的大腿缝间前后滑蹭",
      "weight": 1.1
    },
    {
      "id": "t2_thigh_lap_sit",
      "name": "坐男方腿上（丝袜/裸腿）股交",
      "category": "thigh_butt",
      "unlocked_only": false,
      "scene_fit": [
        "坐姿",
        "椅子",
        "沙发",
        "长凳",
        "马车"
      ],
      "desc": "女方背坐或面对面坐在男方大腿上，掀起裙摆褪下内裤，以臀腿缝紧夹柱身前后磨蹭",
      "weight": 1.15
    },
    {
      "id": "t2_thigh_prone_back",
      "name": "趴姿后方（丝袜/裸腿）股交",
      "category": "thigh_butt",
      "unlocked_only": true,
      "scene_fit": [
        "床榻",
        "软垫",
        "毛毡垫"
      ],
      "desc": "女方伏趴在床榻或毛毡上微翘臀部，男方俯压背上将肉棒夹在臀沟与大腿缝间大力滑蹭",
      "weight": 1.8
    },
    {
      "id": "t2_thigh_supine_clamp",
      "name": "仰躺/半靠并腿（丝袜/裸腿）腿交",
      "category": "thigh_butt",
      "unlocked_only": false,
      "scene_fit": [
        "床榻",
        "沙发",
        "软垫",
        "室内"
      ],
      "desc": "女方仰躺或半靠并紧双腿，用大腿内侧紧致肌肤与丝袜包裹柱身抽送",
      "weight": 1.05
    },
    {
      "id": "t2_thigh_stand_lift",
      "name": "站立单腿架起（丝袜/裸腿）腿根蹭弄",
      "category": "thigh_butt",
      "unlocked_only": false,
      "scene_fit": [
        "站立",
        "靠墙",
        "窄空间",
        "箱旁"
      ],
      "desc": "抬起一条腿架在箱沿、椅边或对方腰侧，让肉棒贴着大腿根内侧与花唇边缘磨滑",
      "weight": 1.1
    },
    {
      "id": "t2_paizuri_kneel",
      "name": "跪姿乳交",
      "category": "paizuri",
      "unlocked_only": false,
      "scene_fit": [
        "室内",
        "坐姿",
        "床边",
        "窄空间"
      ],
      "desc": "男方坐靠或站立，女方跪在双腿间敞开领口，双手拢紧丰满双乳包住肉棒上下揉推",
      "weight": 1.2
    },
    {
      "id": "t2_paizuri_prone",
      "name": "趴姿/俯身乳交",
      "category": "paizuri",
      "unlocked_only": false,
      "scene_fit": [
        "床榻",
        "窄空间",
        "工作台后",
        "门后"
      ],
      "desc": "男方仰躺或坐靠，女方俯趴在腿间或压低身位靠前，用沉甸甸的温软乳肉贴磨柱身",
      "weight": 1.15
    },
    {
      "id": "t2_paizuri_nipple_tease",
      "name": "乳尖扫蹭龟头",
      "category": "paizuri",
      "unlocked_only": false,
      "scene_fit": [
        "室内",
        "床榻",
        "坐姿",
        "温泉"
      ],
      "desc": "微微前倾用挺立敏感的乳头来回轻刷对方滚烫的冠状沟与柱身",
      "weight": 1.05
    },
    {
      "id": "t2_paizuri_naizuri",
      "name": "贴胸滑蹭乳交（娇小胸围适配）",
      "category": "paizuri",
      "unlocked_only": false,
      "scene_fit": [
        "室内",
        "床榻",
        "坐姿"
      ],
      "desc": "不用强挤乳沟，直接将滚烫柱身贴在光滑平坦的胸口与敏感乳尖间配合津液上下滑蹭",
      "weight": 1
    },
    {
      "id": "t2_paizuri_lying",
      "name": "躺姿乳交（女方仰躺、男方跨跪胸腹顶蹭）",
      "category": "paizuri",
      "unlocked_only": true,
      "scene_fit": [
        "床榻",
        "软垫",
        "沙发"
      ],
      "desc": "女方仰躺着双手拢紧双乳，由跨跪在腰腹上的男方自行耸腰在深邃乳沟里抽送",
      "weight": 0.4
    },
    {
      "id": "t2_paizuri_straddle_thighs",
      "name": "女方跪跨大腿间俯身乳交",
      "category": "paizuri",
      "unlocked_only": true,
      "scene_fit": [
        "床榻",
        "软垫",
        "沙发"
      ],
      "desc": "男方仰躺，女方跪跨在其大腿上方俯身将双乳压住肉棒，自己掌控上下夹胸起伏",
      "weight": 0.35
    },
    {
      "id": "t2_paizuri_69",
      "name": "69式反向乳交",
      "category": "paizuri",
      "unlocked_only": true,
      "scene_fit": [
        "床榻",
        "软垫"
      ],
      "desc": "两人首尾反向交叠，女方背对男方脸部俯身夹胸乳交，男方同步在下方轻吻或舔弄下身",
      "weight": 0.35
    },
    {
      "id": "t2_paizuri_mouth_combo",
      "name": "乳口并用",
      "category": "paizuri",
      "unlocked_only": true,
      "scene_fit": [
        "室内",
        "坐姿",
        "床榻",
        "窄空间"
      ],
      "desc": "双乳紧紧包裹柱身上下夹弄，每当龟头从乳沟顶探出便伸舌轻舔含吮",
      "weight": 0.45
    },
    {
      "id": "t2_armpit_rub",
      "name": "腋交",
      "category": "paizuri",
      "unlocked_only": true,
      "scene_fit": [
        "室内",
        "坐姿",
        "床榻",
        "温泉"
      ],
      "desc": "侧身依偎在怀里微抬起手臂，露出光滑温软的腋窝合拢夹住柱身伴随低喘轻蹭",
      "weight": 0.35
    },
    {
      "id": "t2_oral_kneel_gaze",
      "name": "女方跪姿抬头凝视口交",
      "category": "oral",
      "unlocked_only": false,
      "scene_fit": [
        "室内",
        "窄空间",
        "工作台后",
        "床边"
      ],
      "desc": "男方坐靠或站立，女方跪在双腿之间含住龟头缓缓吞吐并羞怯抬头对视",
      "weight": 0.95
    },
    {
      "id": "t2_oral_under_table",
      "name": "女方桌下盲区蹲伏口交",
      "category": "oral",
      "unlocked_only": false,
      "scene_fit": [
        "桌下",
        "书房",
        "会议室",
        "图书室"
      ],
      "desc": "男方端坐桌前，女方蹲藏在厚重桌布与长桌阴影下含着柱身悄声吞吐",
      "weight": 0.95
    },
    {
      "id": "t2_oral_curtain_corner",
      "name": "女方帘后/暗角蹲伏口交",
      "category": "oral",
      "unlocked_only": false,
      "scene_fit": [
        "帘后",
        "门后",
        "货箱后",
        "窄空间"
      ],
      "desc": "两人避入布帘、门后或木箱死角，女方压低声音蹲跪含弄，随时警惕外侧动静",
      "weight": 0.9
    },
    {
      "id": "t2_oral_still_suck",
      "name": "静置含吻口交（含着不动轻吮）",
      "category": "oral",
      "unlocked_only": false,
      "scene_fit": [
        "窄空间",
        "门后",
        "桌下",
        "室内"
      ],
      "desc": "不剧烈吞吐，只将滚烫龟头整颗含在温热湿软嘴里用舌面轻磨慢吸，安静又勾人",
      "weight": 0.85
    },
    {
      "id": "t2_oral_lying_prone",
      "name": "男方仰躺、女方伏卧腿间口交",
      "category": "oral",
      "unlocked_only": false,
      "scene_fit": [
        "床榻",
        "软垫",
        "温泉休息区"
      ],
      "desc": "男方放松仰躺，女方俯伏在双腿间由下而上慢舔柱侧、含吮龟头与滚烫囊袋",
      "weight": 0.85
    },
    {
      "id": "t2_oral_upside_down",
      "name": "仰面垂头/膝枕口交",
      "category": "oral",
      "unlocked_only": true,
      "scene_fit": [
        "床沿",
        "沙发",
        "室内"
      ],
      "desc": "女方仰卧将头轻垂出床沿（或男方仰枕膝上反向凑近），由男方站立缓缓送入温热唇间",
      "weight": 0.45
    },
    {
      "id": "t2_oral_deep_swallow",
      "name": "深喉吞吐与咽精",
      "category": "oral",
      "unlocked_only": true,
      "scene_fit": [
        "室内",
        "床榻",
        "窄空间"
      ],
      "desc": "主动含到喉口深处反复深喉吞吐，伴随喉咙吞咽轻颤并迎着爆发尽数咽下",
      "weight": 0.55
    },
    {
      "id": "t2_oral_open_mouth_tongue",
      "name": "抬头吐舌接精口交",
      "category": "oral",
      "unlocked_only": true,
      "scene_fit": [
        "室内",
        "床榻",
        "坐姿"
      ],
      "desc": "临近释放时松开双唇、微吐湿润粉舌抬头等在龟头前，迎着爆发接在舌尖再羞怯咽下",
      "weight": 0.5
    },
    {
      "id": "t2_oral_edging_tease",
      "name": "边缘寸止口交逗弄",
      "category": "oral",
      "unlocked_only": true,
      "scene_fit": [
        "室内",
        "床榻",
        "坐姿"
      ],
      "desc": "察觉对方快失守时故意松口对着湿亮龟头轻吹温热气音，俏皮逗到对方求饶",
      "weight": 0.4
    },
    {
      "id": "t2_hand_whisper",
      "name": "并肩贴耳低语手交",
      "category": "handjob",
      "unlocked_only": false,
      "scene_fit": [
        "站立",
        "坐姿",
        "窄空间",
        "室外盲区"
      ],
      "desc": "并肩紧靠压低气音在耳边轻语调侃，同时用温软小手贴着柱身缓慢套弄",
      "weight": 1
    },
    {
      "id": "t2_hand_cloak_cover",
      "name": "盲区遮挡隐秘手交",
      "category": "handjob",
      "unlocked_only": false,
      "scene_fit": [
        "室外盲区",
        "马车",
        "站立",
        "门后",
        "窄空间"
      ],
      "desc": "借斗篷、袖摆或墙角阴影严密遮挡，直接探手轻悄熟练地帮对方抚慰释放",
      "weight": 1
    },
    {
      "id": "t2_hand_lap_kiss",
      "name": "面对面跨坐腿上深吻手交",
      "category": "handjob",
      "unlocked_only": false,
      "scene_fit": [
        "坐姿",
        "沙发",
        "椅子",
        "床榻"
      ],
      "desc": "女方面对面跨坐腿上紧拥深吻交换呼吸，小手探进两人小腹之间温柔套弄",
      "weight": 1.05
    },
    {
      "id": "t2_hand_nursing",
      "name": "授乳手交（边吮吸乳头边手交）",
      "category": "handjob",
      "unlocked_only": false,
      "scene_fit": [
        "室内",
        "坐姿",
        "床榻",
        "沙发"
      ],
      "desc": "女方温柔把男方拥入胸怀任其含吮乳头撒娇，同时温软小手在下方缓慢套弄",
      "weight": 1.1
    },
    {
      "id": "t2_water_secret",
      "name": "水下隐秘手交或足交",
      "category": "handjob",
      "unlocked_only": false,
      "scene_fit": [
        "温泉",
        "河畔",
        "沐浴间"
      ],
      "desc": "借温热泉水与水雾遮挡，水面之上神态如常、水面之下悄然用手或裸足撩拨释放",
      "weight": 0.65
    },
    {
      "id": "t2_frottage_stand_entrance",
      "name": "站立/靠墙穴口素股磨蹭",
      "category": "frottage",
      "unlocked_only": false,
      "scene_fit": [
        "站立",
        "窄空间",
        "靠墙",
        "箱旁"
      ],
      "desc": "褪去内裤后将滚烫龟头贴在湿润花唇与阴蒂上反复滑磨，徘徊穴口而不滑入",
      "weight": 2.2
    },
    {
      "id": "t2_frottage_behind_clamp",
      "name": "背后贴身夹腿素股",
      "category": "frottage",
      "unlocked_only": false,
      "scene_fit": [
        "站立",
        "窄空间",
        "靠墙",
        "箱旁",
        "工作台旁"
      ],
      "desc": "从背后揽住腰，褪下内裤夹紧双腿将柱身卡在大腿缝与花唇间前后磨蹭",
      "weight": 2
    },
    {
      "id": "t2_frottage_lap_straddle",
      "name": "女方跨坐腿上裸贴素股",
      "category": "frottage",
      "unlocked_only": true,
      "scene_fit": [
        "坐姿",
        "沙发",
        "长凳",
        "床榻",
        "马车"
      ],
      "desc": "褪掉内裤面对面跨坐在男方大腿上大胆扭腰，让湿透花唇整根夹磨滚烫柱身",
      "weight": 1.9
    },
    {
      "id": "t2_reverse_kneel_front",
      "name": "男方单膝跪地正面舔阴",
      "category": "reverse_finger",
      "unlocked_only": false,
      "scene_fit": [
        "室内",
        "窄空间",
        "靠墙",
        "床榻",
        "箱旁"
      ],
      "desc": "男方撩起裙摆褪下内裤、单膝跪在腿间，用舌尖挑开花唇绕着阴蒂吸吮舔阴",
      "weight": 0.8
    },
    {
      "id": "t2_reverse_table_sit",
      "name": "抱坐桌面/高台正面舔阴",
      "category": "reverse_finger",
      "unlocked_only": false,
      "scene_fit": [
        "书房",
        "工坊",
        "工作台",
        "木箱",
        "室内"
      ],
      "desc": "把女方抱坐上书桌、工作台或木箱边缘，双腿架在男方肩头被仰头细致舔阴",
      "weight": 0.8
    },
    {
      "id": "t2_reverse_rear_bend",
      "name": "俯身桌沿/床沿从后舔阴与指交",
      "category": "reverse_finger",
      "unlocked_only": false,
      "scene_fit": [
        "床沿",
        "工作台",
        "木箱",
        "窄空间"
      ],
      "desc": "女方微倾俯身扶住桌沿或床沿，男方从后方分开臀瓣温柔舔阴并探指抠挖",
      "weight": 0.8
    },
    {
      "id": "t2_reverse_fingering",
      "name": "贴身指交与按揉敏感点",
      "category": "reverse_finger",
      "unlocked_only": false,
      "scene_fit": [
        "站立",
        "坐姿",
        "窄空间",
        "门后",
        "床榻"
      ],
      "desc": "一边亲吻耳垂与嘴角，另一手拨开内裤并拢修长手指探入湿润花径轻缓抠挖按揉",
      "weight": 0.7
    },
    {
      "id": "t2_reverse_pretend_sleep",
      "name": "装睡/半梦半醒悄声指交与爱抚",
      "category": "reverse_finger",
      "unlocked_only": false,
      "scene_fit": [
        "床榻",
        "软垫",
        "休息室"
      ],
      "desc": "两人默契玩装睡不睁眼，女方闭着眼努力压住呼吸，任由对方悄悄探手抚摸指交",
      "weight": 0.7
    },
    {
      "id": "t2_reverse_side_knee_clamp",
      "name": "女方侧卧弓腰舔阴",
      "category": "reverse_finger",
      "unlocked_only": false,
      "scene_fit": [
        "床榻",
        "软垫",
        "沙发"
      ],
      "desc": "女方侧卧在床榻上微微弓腰、双膝轻夹男方头部，承受男方从腿间细细舔阴",
      "weight": 0.7
    },
    {
      "id": "t2_reverse_facesit_pussy",
      "name": "女方跨坐男方脸上舔阴",
      "category": "reverse_finger",
      "unlocked_only": true,
      "scene_fit": [
        "床榻",
        "软垫",
        "沙发"
      ],
      "desc": "男方仰躺，女方撑住床头或墙面跨坐其脸上，由男方捧住大腿仰头细致舔阴",
      "weight": 0.5
    },
    {
      "id": "t2_reverse_tongue_finger",
      "name": "舔阴与指交双重伺候",
      "category": "reverse_finger",
      "unlocked_only": true,
      "scene_fit": [
        "床榻",
        "沙发",
        "室内",
        "软垫"
      ],
      "desc": "女方仰躺大张双腿，任由舌尖卷吸阴蒂、手指同步在湿热内壁深抠按压直至高潮",
      "weight": 0.5
    },
    {
      "id": "t2_reverse_69",
      "name": "69式互相侍奉",
      "category": "reverse_finger",
      "unlocked_only": true,
      "scene_fit": [
        "床榻",
        "软垫",
        "温泉休息区"
      ],
      "desc": "两人侧卧或上下首尾相贴交叠，一边含住对方深吞、一边承受腿间舔弄",
      "weight": 0.5
    },
    {
      "id": "t2_reverse_mutual_masturbation",
      "name": "注视下互相自慰",
      "category": "reverse_finger",
      "unlocked_only": true,
      "scene_fit": [
        "床榻",
        "室内",
        "温泉"
      ],
      "desc": "两人在彼此滚烫注视下羞红着脸亲手抚弄自己，或轻声引导对方动作直至同时攀峰",
      "weight": 0.4
    },
    {
      "id": "t2_rimming_facesit",
      "name": "女方跨坐男方脸上舔菊",
      "category": "rimming",
      "unlocked_only": true,
      "scene_fit": [
        "床榻",
        "软垫",
        "沙发"
      ],
      "desc": "男方仰躺，女方跨坐其面部上方，由男方双手轻捧臀瓣仰头细致舔舐敏感后穴",
      "weight": 0.85
    },
    {
      "id": "t2_rimming_table_bend",
      "name": "女方趴桌后方舔菊",
      "category": "rimming",
      "unlocked_only": true,
      "scene_fit": [
        "书桌",
        "工作台",
        "木箱",
        "室内"
      ],
      "desc": "女方俯趴在桌面或木箱上，男方从后方双手分开雪白臀瓣用温软舌尖细细舔弄后穴",
      "weight": 0.85
    },
    {
      "id": "t2_rimming_bed_kneel",
      "name": "女方跪趴床榻后方舔菊",
      "category": "rimming",
      "unlocked_only": true,
      "scene_fit": [
        "床榻",
        "软垫",
        "毛毡垫"
      ],
      "desc": "女方在床榻或毛毡上跪伏塌腰，男方从后方分开臀瓣细致舔舐后穴与轻探边缘",
      "weight": 0.85
    },
    {
      "id": "t2_rimming_supine_legs_up",
      "name": "女方仰躺抬腿正面舔菊",
      "category": "rimming",
      "unlocked_only": true,
      "scene_fit": [
        "床榻",
        "软垫",
        "沙发"
      ],
      "desc": "女方仰躺床榻高抬双腿或架在男方肩头，男方托住臀部由下而上细致舔舐后穴",
      "weight": 0.85
    },
    {
      "id": "t2_rimming_anal_finger",
      "name": "后穴指交与轻缓扩张",
      "category": "rimming",
      "unlocked_only": true,
      "scene_fit": [
        "床榻",
        "软垫",
        "沙发",
        "室内"
      ],
      "desc": "充分润湿后用指腹在敏感后穴口打圈轻揉，一点点探入单指或双指缓缓扩张按压",
      "weight": 0.85
    },
    {
      "id": "t2_sil_oral",
      "name": "剪影口交",
      "category": "silhouette_nonpen",
      "unlocked_only": false,
      "scene_fit": [
        "逆光盲区",
        "室内"
      ],
      "desc": "透过遮挡物映出清晰剪影：女方跪在男方身前低头起伏吞吐的摇曳轮廓",
      "weight": 0.45
    },
    {
      "id": "t2_sil_kneel_hand",
      "name": "剪影女跪手交",
      "category": "silhouette_nonpen",
      "unlocked_only": false,
      "scene_fit": [
        "逆光盲区",
        "室内"
      ],
      "desc": "逆光剪影里清晰映出女方跪坐身前、手腕规律上下套弄的轮廓",
      "weight": 0.4
    },
    {
      "id": "t2_sil_stand_hand",
      "name": "剪影站立紧贴手交",
      "category": "silhouette_nonpen",
      "unlocked_only": false,
      "scene_fit": [
        "逆光盲区",
        "室内"
      ],
      "desc": "两道站立身影几乎贴成一体，剪影中能看见肩颈相抵与手臂细微抽动的轮廓",
      "weight": 0.4
    },
    {
      "id": "t2_sil_kneel_paizuri",
      "name": "剪影女方跪姿乳交",
      "category": "silhouette_nonpen",
      "unlocked_only": false,
      "scene_fit": [
        "逆光盲区",
        "室内"
      ],
      "desc": "逆光轮廓中可见女方跪姿俯靠在男方腿前、上身随胸推节奏起伏晃动",
      "weight": 0.4
    },
    {
      "id": "t2_sil_double_foot",
      "name": "剪影双足足交",
      "category": "silhouette_nonpen",
      "unlocked_only": false,
      "scene_fit": [
        "逆光盲区",
        "室内"
      ],
      "desc": "剪影清晰勾勒出女方高抬纤细双腿、双脚贴着男方胯间上下踩动的线条",
      "weight": 0.4
    },
    {
      "id": "t2_sil_trampling_foot",
      "name": "剪影踩踏足交",
      "category": "silhouette_nonpen",
      "unlocked_only": false,
      "scene_fit": [
        "逆光盲区",
        "室内"
      ],
      "desc": "逆光剪影中映出男方仰躺下方、女方站立居高临下抬脚踩揉胯间的支配轮廓",
      "weight": 0.4
    },
    {
      "id": "t2_sil_cunnilingus",
      "name": "剪影舔阴",
      "category": "silhouette_nonpen",
      "unlocked_only": false,
      "scene_fit": [
        "逆光盲区",
        "室内"
      ],
      "desc": "剪影里清晰可见男方低头埋首在女方腿间舔阴，女方微仰后倾的摇曳轮廓",
      "weight": 0.35
    }
  ],
  "tier3_penetrative": [
    {
      "id": "t3_missionary_tender",
      "name": "正面传教士",
      "category": "missionary",
      "scene_fit": [
        "床榻",
        "软垫",
        "室内"
      ],
      "desc": "仰卧在床榻或软垫上，双腿轻环对方腰身，十指相扣正面深吻与深入交融",
      "weight": 0.22
    },
    {
      "id": "t3_missionary_legs_up",
      "name": "正面抬腿深插",
      "category": "missionary",
      "scene_fit": [
        "床榻",
        "软垫",
        "沙发"
      ],
      "desc": "正面仰躺时对方温柔托起双腿高抬或架在肩头，拉近角度深入顶弄",
      "weight": 0.28
    },
    {
      "id": "t3_missionary_mating_press",
      "name": "压腿深插（屈膝压胸正入）",
      "category": "missionary",
      "scene_fit": [
        "床榻",
        "软垫"
      ],
      "desc": "男方跪直压住女方高屈贴近胸口的双腿，垂直向下抵至最深处紧密顶弄",
      "weight": 0.32
    },
    {
      "id": "t3_missionary_leg_lock",
      "name": "双腿盘腰锁紧正入",
      "category": "missionary",
      "scene_fit": [
        "床榻",
        "软垫",
        "室内"
      ],
      "desc": "正面动情深交时，女方双腿（丝袜/裸腿）交叉死死勾锁男方腰臀不愿松开",
      "weight": 0.26
    },
    {
      "id": "t3_missionary_closed_legs",
      "name": "并腿紧致正入",
      "category": "missionary",
      "scene_fit": [
        "床榻",
        "软垫"
      ],
      "desc": "进入后并拢伸直双腿、男方双腿在外轻夹，大腿紧贴使内壁包裹感收紧",
      "weight": 0.24
    },
    {
      "id": "t3_missionary_bed_edge_stand",
      "name": "床沿站立正入",
      "category": "missionary",
      "scene_fit": [
        "床沿",
        "沙发边",
        "室内"
      ],
      "desc": "女方仰躺床沿或沙发边缘，男方站立托起双腿居高临下深入顶弄",
      "weight": 0.28
    },
    {
      "id": "t3_footlick_missionary",
      "name": "正面仰躺抬腿结合 + 边插边舔吻（丝袜/裸足）脚趾脚心",
      "category": "foot_sex",
      "scene_fit": [
        "床榻",
        "软垫",
        "沙发"
      ],
      "desc": "正面仰躺抬起一只或双腿时，男方一边深入抽送一边低头舔吻贴近唇边的脚趾与脚心",
      "weight": 0.6
    },
    {
      "id": "t3_footlick_table",
      "name": "桌面仰躺抬腿结合 + 边插边舔吻（丝袜/裸足）脚趾脚心",
      "category": "foot_sex",
      "scene_fit": [
        "书桌",
        "工作台",
        "木箱",
        "室内"
      ],
      "desc": "女方仰躺桌面高抬细腿，男方站立正面顶入的同时捧住她纤细脚踝边插边舔吻足底",
      "weight": 0.6
    },
    {
      "id": "t3_footlick_bed_edge",
      "name": "床沿仰躺抬腿结合 + 边插边舔吻（丝袜/裸足）脚趾脚心",
      "category": "foot_sex",
      "scene_fit": [
        "床沿",
        "沙发边",
        "室内"
      ],
      "desc": "女方仰躺床沿抬腿架在男方胸肩，男方边挺腰深插边含吻她微微蜷缩的脚尖与足弓",
      "weight": 0.6
    },
    {
      "id": "t3_foot_missionary_face",
      "name": "正面传教士 +（丝袜/裸足）单脚踩脸",
      "category": "foot_sex",
      "scene_fit": [
        "床榻",
        "软垫",
        "沙发"
      ],
      "desc": "男方正面传教士深插时，女方高抬一条长腿将柔嫩脚心轻踩贴在男方脸颊与鼻唇间任其嗅闻",
      "weight": 0.6
    },
    {
      "id": "t3_foot_missionary_chest",
      "name": "正面传教士 +（丝袜/裸足）双脚踩胸借力",
      "category": "foot_sex",
      "scene_fit": [
        "床榻",
        "软垫",
        "沙发"
      ],
      "desc": "正面深插抽送时，女方屈腿将双脚脚心踩在男方胸膛借力抵住冲击，动情时脚趾紧紧蜷缩",
      "weight": 0.6
    },
    {
      "id": "t3_foot_cowgirl_chest",
      "name": "女上位后仰骑乘 +（丝袜/裸足）单脚搭胸",
      "category": "foot_sex",
      "scene_fit": [
        "床榻",
        "软垫",
        "沙发"
      ],
      "desc": "女方跨坐上方微微后仰撑住身子起伏骑乘，同时抬起一条长腿将脚心轻踩搭在男方胸膛主导支配",
      "weight": 0.6
    },
    {
      "id": "t3_cowgirl_front",
      "name": "女上位正面骑乘",
      "category": "cowgirl",
      "scene_fit": [
        "床榻",
        "沙发",
        "长凳",
        "软垫"
      ],
      "desc": "男方仰躺或半靠，女方跨坐上方自己掌控深浅快慢，时而俯身抱颈、时而挺腰摇动",
      "weight": 0.35
    },
    {
      "id": "t3_cowgirl_reverse",
      "name": "反向骑乘位",
      "category": "cowgirl",
      "scene_fit": [
        "床榻",
        "沙发",
        "软垫"
      ],
      "desc": "背对男方跨坐在上方起伏，露出美背与臀线，偶尔羞红着脸回头对视",
      "weight": 0.45
    },
    {
      "id": "t3_cowgirl_grinding",
      "name": "前倾紧贴慢磨骑乘",
      "category": "cowgirl",
      "scene_fit": [
        "床榻",
        "沙发",
        "软垫"
      ],
      "desc": "软绵绵俯趴在男方胸膛抱住肩颈，只用纤腰前后细密碾磨阴蒂与深处",
      "weight": 0.4
    },
    {
      "id": "t3_cowgirl_amazon",
      "name": "女上位压腿反攻（亚马逊位）",
      "category": "cowgirl",
      "scene_fit": [
        "床榻",
        "软垫"
      ],
      "desc": "男方仰躺屈腿向上抬起，女方坐跨上方居高临下主导节奏，强支配反差感十足",
      "weight": 0.45
    },
    {
      "id": "t3_seated_face_to_face",
      "name": "面对面坐抱",
      "category": "seated",
      "scene_fit": [
        "坐姿",
        "椅子",
        "木箱",
        "马车",
        "窄空间"
      ],
      "desc": "男方坐稳，女方面对面跨坐进怀里双臂勾紧脖颈，长裙自然垂落遮住结合处",
      "weight": 1.65
    },
    {
      "id": "t3_seated_back_to_chest",
      "name": "坐姿背靠怀里后入",
      "category": "seated",
      "scene_fit": [
        "坐姿",
        "椅子",
        "露台",
        "马车",
        "长凳"
      ],
      "desc": "女方背靠男方胸膛坐在怀里，两人同向望向前方，男方托腿顶入并揉胸逗弄",
      "weight": 1.65
    },
    {
      "id": "t3_spooning_side",
      "name": "背对侧卧侧入",
      "category": "side",
      "scene_fit": [
        "床榻",
        "软垫",
        "睡袋",
        "窄空间"
      ],
      "desc": "两人并排侧躺、男方从背后温柔环抱进入，拉起薄被或斗篷遮挡格外私密",
      "weight": 0.9
    },
    {
      "id": "t3_face_side_entry",
      "name": "面对面抬腿侧入",
      "category": "side",
      "scene_fit": [
        "床榻",
        "软垫",
        "木料阴影",
        "窄空间"
      ],
      "desc": "面对面侧卧，将上方一腿搭在对方腰际缓缓相连，鼻尖相抵贴面低喘",
      "weight": 0.9
    },
    {
      "id": "t3_pretend_sleep_entry",
      "name": "装睡/半梦半醒悄声结合",
      "category": "side",
      "scene_fit": [
        "床榻",
        "软垫",
        "睡袋"
      ],
      "desc": "两人默契玩装睡不睁眼，压着呼吸感受对方悄悄掀被贴近、缓缓滑入律动",
      "weight": 0.85
    },
    {
      "id": "t3_side_scissor",
      "name": "侧卧剪刀位（双腿交错深顶）",
      "category": "side",
      "scene_fit": [
        "床榻",
        "软垫",
        "室内"
      ],
      "desc": "两人身体呈斜角侧卧交错、双腿如剪刀般嵌合，既能清楚看见结合处又能深入顶弄",
      "weight": 0.9
    },
    {
      "id": "t3_standing_front_wall",
      "name": "站立正面抵墙抬腿",
      "category": "standing",
      "scene_fit": [
        "站立",
        "靠墙",
        "窄空间",
        "树后",
        "门后"
      ],
      "desc": "背靠石壁、门板或树干，对方稳稳托起一条大腿架在腰侧正面进入",
      "weight": 0.8
    },
    {
      "id": "t3_standing_carry_wall",
      "name": "正面火车便当",
      "category": "standing",
      "scene_fit": [
        "站立",
        "靠墙",
        "室内",
        "窄空间"
      ],
      "desc": "男方托起双臀悬空抱紧或抵靠墙面支撑，女方双腿勾腰、双手紧搂脖颈承欢",
      "weight": 0.75
    },
    {
      "id": "t3_standing_back_carry",
      "name": "背面火车便当",
      "category": "standing",
      "scene_fit": [
        "站立",
        "室内",
        "窄空间"
      ],
      "desc": "男方从背后以小臂勾住女方双膝腿窝将整个人悬空举起，女方背靠男方胸膛、双腿大张承受悬空后入",
      "weight": 0.75
    },
    {
      "id": "t3_standing_back_carry_display",
      "name": "背面火车便当羞耻展示",
      "category": "standing",
      "scene_fit": [
        "站立",
        "室内",
        "镜前",
        "窗边",
        "门隙"
      ],
      "desc": "男方从背后勾膝悬空举起女方后入，刻意将她双腿大张、结合处一览无余的正面朝向镜面、窗外或他人视线盲区边缘羞耻展示",
      "weight": 0.75
    },
    {
      "id": "t3_standing_rear_one_leg",
      "name": "站立背靠托单腿后入",
      "category": "standing",
      "scene_fit": [
        "站立",
        "窄空间",
        "靠墙",
        "树后"
      ],
      "desc": "男方站立从后贴紧并托起女方一条细腿进入，比干扶物体更有贴身掌控与互动感",
      "weight": 0.75
    },
    {
      "id": "t3_table_edge_front",
      "name": "桌面/台面仰躺正面",
      "category": "table",
      "scene_fit": [
        "工作台",
        "书桌",
        "木箱",
        "石台",
        "室内"
      ],
      "desc": "抱上书桌、工作台或平滑木箱边缘坐靠仰躺，撩起裙摆双腿微张正面顶入",
      "weight": 1.2
    },
    {
      "id": "t3_mirror_view_entry",
      "name": "对镜（站立/坐姿）结合",
      "category": "table",
      "scene_fit": [
        "室内",
        "镜前",
        "卧房"
      ],
      "desc": "面对镜面结合，让女方清晰看见自己动情泛红的神态与结合画面",
      "weight": 1.15
    },
    {
      "id": "t3_window_view_entry",
      "name": "窗前（站立/坐姿）结合",
      "category": "table",
      "scene_fit": [
        "窗边",
        "露台",
        "室内"
      ],
      "desc": "紧贴窗台或露台边结合，迎着窗外夜风与光线，带着随时可能被看见的羞耻刺激",
      "weight": 1.1
    },
    {
      "id": "t3_prone_flat_back",
      "name": "趴卧平躺后入",
      "category": "doggy",
      "scene_fit": [
        "床榻",
        "软垫",
        "毛毡垫"
      ],
      "desc": "整个人伏趴在床榻或毛毯上伸直双腿，男方俯身整片覆盖后背深入顶弄",
      "weight": 1.35
    },
    {
      "id": "t3_prone_cushion_doggy",
      "name": "软垫/床榻跪趴后入",
      "category": "doggy",
      "scene_fit": [
        "床榻",
        "软垫",
        "毛毡垫"
      ],
      "desc": "在床榻或毛毡垫上跪伏轻压上身，对方抚背扣腰从后缓缓深入抽送",
      "weight": 1.1
    },
    {
      "id": "t3_standing_doggy_lowfreq",
      "name": "站立扶物后入",
      "category": "doggy",
      "scene_fit": [
        "站立",
        "窄空间",
        "窗台",
        "箱旁"
      ],
      "desc": "轻扶窗台、桌沿或木箱微倾上身从后进入，回头羞怯对视",
      "weight": 0.5
    },
    {
      "id": "t3_water_float_entry",
      "name": "温泉/水下托抱结合",
      "category": "water",
      "scene_fit": [
        "温泉",
        "浅滩",
        "浴池"
      ],
      "desc": "借温泉浮力稳稳托起轻盈身躯贴合进入，水波随律动荡开涟漪、水汽掩映",
      "weight": 1.1
    },
    {
      "id": "t3_anal_kneel_doggy",
      "name": "跪趴后入肛交",
      "category": "anal",
      "scene_fit": [
        "床榻",
        "软垫",
        "毛毡垫"
      ],
      "desc": "充分温热润滑后，女方跪趴床榻放松腰臀，男方从后方缓缓顶入紧致后穴",
      "weight": 0.5
    },
    {
      "id": "t3_anal_prone_flat",
      "name": "俯趴平躺后入肛交",
      "category": "anal",
      "scene_fit": [
        "床榻",
        "软垫",
        "毛毡垫"
      ],
      "desc": "女方平趴在床榻上放松双腿，男方俯压后背轻吻耳颈并缓缓深入后穴",
      "weight": 0.5
    },
    {
      "id": "t3_anal_side_spoon",
      "name": "侧卧背对侧入肛交",
      "category": "anal",
      "scene_fit": [
        "床榻",
        "软垫",
        "睡袋"
      ],
      "desc": "两人背对侧卧，男方从后环抱抚慰前身并贴着臀缝温柔缓慢进入后穴",
      "weight": 0.5
    },
    {
      "id": "t3_anal_supine_legs_up",
      "name": "正面抬腿仰躺肛交",
      "category": "anal",
      "scene_fit": [
        "床榻",
        "软垫",
        "沙发"
      ],
      "desc": "女方仰躺床榻高抬双腿，男方正面直视对方潮红脸庞、托臀缓缓进入后穴",
      "weight": 0.45
    },
    {
      "id": "t3_anal_cowgirl",
      "name": "女上位骑乘肛交",
      "category": "anal",
      "scene_fit": [
        "床榻",
        "沙发",
        "软垫"
      ],
      "desc": "男方仰躺，女方跨坐上方自己掌控节奏与深度，一点点缓缓坐入吞没后穴",
      "weight": 0.45
    },
    {
      "id": "t3_anal_seated_back",
      "name": "坐姿背靠怀里肛交",
      "category": "anal",
      "scene_fit": [
        "坐姿",
        "椅子",
        "沙发",
        "长凳"
      ],
      "desc": "女方背靠男方胸膛坐在怀里被托起双腿缓缓进入后穴，男方腾手揉胸并逗弄阴蒂",
      "weight": 0.45
    },
    {
      "id": "t3_sil_stand_doggy",
      "name": "剪影站立扶物后入",
      "category": "silhouette_pen",
      "scene_fit": [
        "逆光盲区",
        "室内"
      ],
      "desc": "逆光遮挡下映出女方俯身撑物、男方从后顶弄摇晃的清晰剪影",
      "weight": 0.28
    },
    {
      "id": "t3_sil_kneel_doggy",
      "name": "剪影跪趴后入",
      "category": "silhouette_pen",
      "scene_fit": [
        "逆光盲区",
        "室内"
      ],
      "desc": "剪影中清晰勾勒出弓背跪伏与腰臀随抽送起伏的流畅弧线",
      "weight": 0.26
    },
    {
      "id": "t3_sil_wall_lift",
      "name": "剪影站立正面抵墙抬腿",
      "category": "silhouette_pen",
      "scene_fit": [
        "逆光盲区",
        "室内"
      ],
      "desc": "两道站立身影紧贴，清晰映出一条纤细长腿被稳稳托高架在腰侧的剪影",
      "weight": 0.28
    },
    {
      "id": "t3_sil_wall_carry",
      "name": "剪影正面火车便当",
      "category": "silhouette_pen",
      "scene_fit": [
        "逆光盲区",
        "室内"
      ],
      "desc": "剪影中双腿缠腰悬空托起、随律动上下轻晃的高张力轮廓",
      "weight": 0.26
    },
    {
      "id": "t3_sil_back_carry",
      "name": "剪影背面火车便当",
      "category": "silhouette_pen",
      "scene_fit": [
        "逆光盲区",
        "室内"
      ],
      "desc": "逆光剪影中清晰映出男方从背后将女方勾膝悬空抱起、双腿大张并随节奏上下轻晃的轮廓",
      "weight": 0.26
    },
    {
      "id": "t3_sil_seated_lotus",
      "name": "剪影面对面坐抱",
      "category": "silhouette_pen",
      "scene_fit": [
        "逆光盲区",
        "室内"
      ],
      "desc": "坐姿交缠拥抱成一团，剪影随起伏微微摇曳",
      "weight": 0.26
    },
    {
      "id": "t3_sil_seated_back",
      "name": "剪影坐姿背靠怀里后入",
      "category": "silhouette_pen",
      "scene_fit": [
        "逆光盲区",
        "室内"
      ],
      "desc": "两人同向重叠坐靠，剪影中微微后仰的颈线与晃动节奏一览无余",
      "weight": 0.28
    },
    {
      "id": "t3_sil_cowgirl",
      "name": "剪影女上位骑乘",
      "category": "silhouette_pen",
      "scene_fit": [
        "逆光盲区",
        "室内"
      ],
      "desc": "逆光下映出女方挺腰起伏、长发随节奏轻甩的绝美剪影",
      "weight": 0.28
    },
    {
      "id": "t3_sil_missionary",
      "name": "剪影正面传教士",
      "category": "silhouette_pen",
      "scene_fit": [
        "逆光盲区",
        "室内"
      ],
      "desc": "柔和逆光里勾勒出交叠贴合、缓慢起伏的亲密剪影",
      "weight": 0.26
    },
    {
      "id": "t3_sil_side_lift",
      "name": "剪影抬腿侧入",
      "category": "silhouette_pen",
      "scene_fit": [
        "逆光盲区",
        "室内"
      ],
      "desc": "剪影中清晰可见侧卧贴近、抬起一腿轻勾对方腰侧的细腻轮廓",
      "weight": 0.28
    }
  ],
  "multi_overlay": [
    {
      "id": "mo_double_handjob",
      "name": "左右双手同时手交",
      "category": "nonpen_combo",
      "require_penetrated": false,
      "desc": "被两人一左一右围在中间，左右小手同时握住两人交替套弄"
    },
    {
      "id": "mo_mouth_and_hand",
      "name": "一口一手交替侍奉",
      "category": "nonpen_combo",
      "require_penetrated": false,
      "desc": "嘴里含着一人缓慢吞吐，同时腾出一只手替身旁另一人细细套弄并偶尔交换"
    },
    {
      "id": "mo_foot_and_hand",
      "name": "（丝袜/裸足）足手并用双线分工",
      "category": "nonpen_combo",
      "require_penetrated": false,
      "desc": "双脚替面前一人足交踩蹭，温软双手同时握住身侧另一人同步手交"
    },
    {
      "id": "mo_double_oral_switch",
      "name": "一张嘴轮流照顾两根",
      "category": "nonpen_combo",
      "require_penetrated": false,
      "desc": "跪在两人之间，双手各握一根，双唇在两根滚烫柱身之间交替亲吻含弄"
    },
    {
      "id": "mo_oral_and_cunnilingus",
      "name": "前方口交 + 后/下舔阴指交",
      "category": "nonpen_combo",
      "require_penetrated": false,
      "desc": "嘴里正含着一人吞吐，身后或腿间同时由另一人拨开内裤细细舔阴指交"
    },
    {
      "id": "mo_paizuri_plus_hand_kiss",
      "name": "乳交 + 另一人贴吻或手交",
      "category": "nonpen_combo",
      "require_penetrated": false,
      "desc": "双乳夹住一人上下乳交，同时腾手替另一人套弄或由对方从旁侧轻吻耳垂揉腰"
    },
    {
      "id": "mo_double_foreplay_service",
      "name": "双人上下同时爱抚（上吻乳+下舔阴指交）",
      "category": "nonpen_combo",
      "require_penetrated": false,
      "desc": "一人在上方深吻吮乳，另一人在下方舔阴与指交，双线齐攻"
    },
    {
      "id": "mo_frottage_plus_oral",
      "name": "后方素股蹭弄 + 前方口交",
      "category": "nonpen_combo",
      "require_penetrated": false,
      "desc": "身后由一人贴身夹腿素股磨蹭，身前俯身含住另一人吞吐"
    },
    {
      "id": "mo_relay_non_penetrative",
      "name": "两人轮换不同非插入玩法",
      "category": "nonpen_combo",
      "require_penetrated": false,
      "desc": "刚替一人做完乳交或足交，立刻转身换口交或素股侍奉另一人，花样不重样"
    },
    {
      "id": "mo_double_oral_parallel_cheek",
      "name": "M字蹲坐双龙贴脸并拢同舔",
      "category": "nonpen_combo",
      "require_penetrated": false,
      "desc": "女方双腿大张蹲坐在两人之间，两根滚烫柱身贴着左右脸颊并拢，女方伸舌同时舔吻双根龟头并交替含吮"
    },
    {
      "id": "mo_double_foot_plus_third",
      "name": "双脚各踩一人（丝袜/裸足）足交 + 口交或手交第三人",
      "category": "nonpen_combo",
      "require_penetrated": false,
      "desc": "女方坐靠或半躺，左右双脚分别替面前两人足交踩蹭，同时张口含住或伸手套弄身旁另一人"
    },
    {
      "id": "mo_back_entry_plus_oral",
      "name": "后入/侧入/跪趴 + 前方口交",
      "category": "back_sandwich",
      "require_penetrated": true,
      "desc": "一人用背向体位深入顶弄，同时身前俯身含住另一人缓慢吞吐"
    },
    {
      "id": "mo_back_entry_plus_paizuri",
      "name": "后入/跪趴 + 前方乳交",
      "category": "back_sandwich",
      "require_penetrated": true,
      "desc": "一人从后方节奏抽送，低头顺着晃动用双乳夹住身前另一人的肉棒摩擦"
    },
    {
      "id": "mo_sandwich_swap",
      "name": "前口后入中途互换位置",
      "category": "back_sandwich",
      "require_penetrated": true,
      "desc": "前口后入进行到一半，两人默契互换前后位置继续，体验不同节奏"
    },
    {
      "id": "mo_side_entry_plus_kiss_hand",
      "name": "侧卧进入 + 正面亲吻与手交",
      "category": "back_sandwich",
      "require_penetrated": true,
      "desc": "一人从后背对侧卧进入，另一人面对面贴躺亲吻并享受小手轻柔套弄"
    },
    {
      "id": "mo_rear_hold_plus_front_lick",
      "name": "背后托抱结合 + 前方另一人舔阴或吮乳",
      "category": "back_sandwich",
      "require_penetrated": true,
      "desc": "一人从后托抱结合，另一人在前方蹲跪轻吻胸乳或舔阴"
    },
    {
      "id": "mo_one_entry_one_back_caress",
      "name": "坐姿/站立正面结合 + 另一人从后环抱揉胸吻颈",
      "category": "back_sandwich",
      "require_penetrated": true,
      "desc": "适合只有一人插入的温柔3P：一人在正面坐抱或抵墙结合，另一人从后环抱揉抚胸乳并轻咬耳垂"
    },
    {
      "id": "mo_double_penetration",
      "name": "双管齐下（一人前穴 + 一人后穴同时结合）",
      "category": "back_sandwich",
      "require_penetrated": true,
      "desc": "一人仰躺下方结合前穴、另一人从后缓缓进入后穴，前后双穴同时被温热填满"
    },
    {
      "id": "mo_back_carry_dp",
      "name": "背面火车便当双穴（后方入菊穴 + 前方入前穴）",
      "category": "back_sandwich",
      "require_penetrated": true,
      "desc": "一人从背后以小臂勾住女方双膝腿窝将其悬空托举并进入后穴，女方双腿大张正面敞露，由另一人从正面直接顶入前穴"
    },
    {
      "id": "mo_standing_sandwich_dp",
      "name": "站立前后夹心双穴（正面火车便当入前穴 + 后方入菊穴）",
      "category": "back_sandwich",
      "require_penetrated": true,
      "desc": "女方正面挂抱在一人怀中承受前穴进入，另一人紧贴后背扶腰缓缓进入后穴，前后紧紧夹住"
    },
    {
      "id": "mo_anal_plus_deepthroat",
      "name": "后入肛交 + 前方深喉口交",
      "category": "back_sandwich",
      "require_penetrated": true,
      "desc": "一人从后方缓缓顶入紧致后穴，女方跪趴或俯身迎向身前另一人深喉含吞"
    },
    {
      "id": "mo_anal_plus_front_cunnilingus",
      "name": "后方入菊穴 + 前方舔阴",
      "category": "back_sandwich",
      "require_penetrated": true,
      "desc": "一人从后方进入后穴抽送，另一人蹲跪在女方身前仰头细致舔阴"
    },
    {
      "id": "mo_table_front_plus_head_oral",
      "name": "桌面/床沿仰躺正入 + 头侧另一人口交",
      "category": "front_ride_combo",
      "require_penetrated": true,
      "desc": "女方仰躺桌面或床沿承受一人正面顶入，同时偏头含住床头站立的另一人吞吐"
    },
    {
      "id": "mo_front_entry_plus_hand",
      "name": "正面/抬腿结合 + 旁侧手交",
      "category": "front_ride_combo",
      "require_penetrated": true,
      "desc": "一人在正面结合，女方偏头伸手替身旁另一人轻柔套弄"
    },
    {
      "id": "mo_front_entry_plus_foot",
      "name": "正面/坐抱结合 + 旁侧（丝袜/裸足）足交",
      "category": "front_ride_combo",
      "require_penetrated": true,
      "desc": "一人在正面或坐抱结合，女方抬起一条细腿用脚尖替旁侧另一人踩蹭"
    },
    {
      "id": "mo_cowgirl_plus_oral",
      "name": "骑乘位 + 前方口交",
      "category": "front_ride_combo",
      "require_penetrated": true,
      "desc": "女方骑在一人身上摇腰起伏，同时前倾俯身含住床边另一人吞吐"
    },
    {
      "id": "mo_cowgirl_plus_double_hand",
      "name": "骑乘位 + 左右双手同时手交",
      "category": "front_ride_combo",
      "require_penetrated": true,
      "desc": "女方骑在一人身上起伏，左右两手同时帮身旁两人手交"
    },
    {
      "id": "mo_reverse_cowgirl_plus_oral",
      "name": "反向骑乘 + 前方深吻或口交",
      "category": "front_ride_combo",
      "require_penetrated": true,
      "desc": "背对一人反向骑乘，正面向前倾身与另一人深吻或替对方口交"
    },
    {
      "id": "mo_seated_plus_front_tease",
      "name": "坐姿背靠后入 + 正面吻乳逗弄",
      "category": "front_ride_combo",
      "require_penetrated": true,
      "desc": "一人坐姿背靠怀里托抱进入，另一人蹲在身前轻吻胸乳与揉弄阴蒂"
    },
    {
      "id": "mo_cowgirl_plus_rear_rimming",
      "name": "骑乘/坐抱前穴结合 + 后方另一人舔菊或指探",
      "category": "front_ride_combo",
      "require_penetrated": true,
      "desc": "女方面对面骑乘或坐抱结合前穴，另一人从后方分开臀瓣细致舔菊或指尖轻探后穴"
    },
    {
      "id": "mo_cross_supine_double_hand",
      "name": "仰卧正入 + 左右双手同时手交",
      "category": "front_ride_combo",
      "require_penetrated": true,
      "desc": "女方仰卧承受一人正面传教士深入，左右两侧各有一人贴近，由女方同时伸出双手替左右两人套弄"
    },
    {
      "id": "mo_front_entry_plus_foot_lick",
      "name": "正面结合 + 旁侧另一人捧脚舔吻（丝袜/裸足）",
      "category": "front_ride_combo",
      "require_penetrated": true,
      "desc": "一人正面抬腿深入结合时，旁侧另一人捧住女方高抬的纤细脚踝，边观战边细致舔吻脚趾与足底"
    },
    {
      "id": "mo_69_plus_rear_entry",
      "name": "69式互相侍奉 + 后方另一人插入",
      "category": "front_ride_combo",
      "require_penetrated": true,
      "desc": "女方在上方与仰躺的一人做69式互舔口交，另一人从女方背后直接进入后穴或前穴抽送"
    },
    {
      "id": "mo_relay_switch_position",
      "name": "两人接力换体位轮番占有",
      "category": "relay_surround",
      "require_penetrated": true,
      "desc": "一人用主池体位1结束拥抱安抚后，立刻换人并切换主池体位2接上"
    },
    {
      "id": "mo_three_men_surround",
      "name": "三人围侍：下插 + 前口 + 侧手",
      "category": "relay_surround",
      "require_penetrated": true,
      "desc": "一人结合、一人前方口交、另一人由小手轻柔套弄，全感官被填满"
    },
    {
      "id": "mo_co_guide_kiss",
      "name": "一人贴身搂抱亲吻引导 + 另一人主动作",
      "category": "relay_surround",
      "require_penetrated": false,
      "desc": "可叠加在任意主动作上：一人在旁亲吻安抚、贴耳调侃鼓励，另一人执行主动作"
    },
    {
      "id": "mo_triple_penetration",
      "name": "三穴齐开（前穴 + 后穴 + 口交同时侍奉）",
      "category": "relay_surround",
      "require_penetrated": true,
      "desc": "一人仰躺下方结合前穴、另一人从后进入后穴，女方同时俯身或偏头含住前方第三人吞吐"
    },
    {
      "id": "mo_ffm_double_foot",
      "name": "二女一男：双女联合（丝袜/裸足）足交",
      "category": "ffm_combo",
      "require_penetrated": false,
      "weight": 0.7,
      "desc": "两位女方并坐默契配合，四只纤细小脚交替或同时踩揉套弄同一根滚烫肉棒"
    },
    {
      "id": "mo_ffm_double_oral",
      "name": "二女一男：双女联合口交",
      "category": "ffm_combo",
      "require_penetrated": false,
      "weight": 0.7,
      "desc": "两位女方跪于身前默契分工，一人含吻龟头、另一人细舔柱侧与囊袋或交替吞吐"
    },
    {
      "id": "mo_ffm_double_paizuri",
      "name": "二女一男：双女夹胸联合乳交",
      "category": "ffm_combo",
      "require_penetrated": false,
      "weight": 0.7,
      "desc": "两位女方左右紧靠，用两对柔软胸乳从两侧合力包裹夹蹭同一根柱身"
    },
    {
      "id": "mo_ffm_entry_assist",
      "name": "二女一男：一女结合 + 另一女亲吻或舔弄旁助",
      "category": "ffm_combo",
      "require_penetrated": true,
      "weight": 0.7,
      "desc": "男方与一女结合时，另一女贴在身侧与二人接吻、揉抚胸乳或协助舔弄敏感点"
    },
    {
      "id": "mo_ffm_relay_entry",
      "name": "二女一男：双女交替骑乘或轮番结合",
      "category": "ffm_combo",
      "require_penetrated": true,
      "weight": 0.7,
      "desc": "两位女方在男方身旁轮流切换体位承欢，未轮到的一人在旁轻吻安抚或替对方擦汗"
    },
    {
      "id": "mo_ffm_facesit_plus_ride_or_oral",
      "name": "二女一男：一女跨坐脸上舔阴 + 另一女下方骑乘或口交",
      "category": "ffm_combo",
      "require_penetrated": true,
      "weight": 0.7,
      "desc": "男方仰躺，一女跨坐其脸上承受仰头舔阴，另一女同时在男方胯间跨坐骑乘或俯身口交"
    },
    {
      "id": "mo_sil_spitroast",
      "name": "剪影前后夹击（后入 + 前方口交）",
      "category": "silhouette_multi",
      "require_penetrated": true,
      "weight": 0.55,
      "desc": "逆光遮挡下映出三道交缠人影：女方跪伏居中，一前一后夹击起伏的轮廓"
    },
    {
      "id": "mo_sil_dp",
      "name": "剪影双穴贯穿",
      "category": "silhouette_multi",
      "require_penetrated": true,
      "weight": 0.55,
      "desc": "逆光剪影中清晰勾勒出两道男性轮廓一上一下或一前一后夹住女方同步律动的轮廓"
    },
    {
      "id": "mo_sil_surround_hand",
      "name": "剪影多人围侍（骑乘或仰卧 + 左右手交）",
      "category": "silhouette_multi",
      "require_penetrated": true,
      "weight": 0.55,
      "desc": "逆光里映出数道人影将女方围在中央、身躯起伏且双臂向两侧同步套弄的轮廓"
    }
  ],
  "partner_profiles": {
    "凯尔": {
      "penetration_unlock_chapter": 284,
      "unlock_note": "第284章《凯尔的清晨——黑丝与第一次插入》解锁",
      "preferred_categories": [
        "foot",
        "oral",
        "reverse_finger",
        "cowgirl",
        "missionary"
      ],
      "style_note": "纯情拘谨、重度黑丝足控偏M，由女方主导节奏与调皮支配"
    },
    "乔治": {
      "penetration_unlock_chapter": 327,
      "unlock_note": "第327~328章《工坊的午后——乔治的第一次》解锁",
      "preferred_categories": [
        "paizuri",
        "oral",
        "handjob",
        "missionary",
        "seated",
        "table",
        "standing"
      ],
      "style_note": "憨厚勤恳精力旺盛，喜欢紧抱与丰满胸乳触感，易脸红却热情直白"
    },
    "雷恩": {
      "penetration_unlock_chapter": 441,
      "unlock_note": "第441章《雷恩的稳重——菲娜选的第二次》解锁",
      "preferred_categories": [
        "thigh_butt",
        "foot",
        "oral",
        "side",
        "seated"
      ],
      "style_note": "沉稳克制重誓言，绝不强迫，仅在温情共鸣或主动亲近下防线动摇"
    },
    "艾德里安": {
      "penetration_unlock_chapter": 448,
      "unlock_note": "第448~449章《玫瑰与烛光——浪子的初夜》解锁",
      "preferred_categories": [
        "reverse_finger",
        "frottage",
        "oral",
        "thigh_butt",
        "paizuri"
      ],
      "style_note": "优雅轻浮重情自尊强，擅长言语推拉、贴耳调侃、绅士前戏与舌舔/指交/素股临界挑逗"
    },
    "多尔金": {
      "penetration_unlock_chapter": 531,
      "unlock_note": "第530~531章《暗室的试甲——工作台后的沉稳贴合》解锁",
      "preferred_categories": [
        "paizuri",
        "oral",
        "handjob",
        "reverse_finger",
        "standing"
      ],
      "style_note": "稳重寡言体魄厚实，行动粗犷但骨子里珍重，偷欢时闷声狂热"
    },
    "哈根": {
      "penetration_unlock_chapter": 546,
      "unlock_note": "第546~547章《温泉的雾气——哈根直接进来了》解锁",
      "preferred_categories": [
        "handjob",
        "paizuri",
        "oral",
        "thigh_butt",
        "foot"
      ],
      "style_note": "直率粗放嘴硬心软，偷欢时心虚脸红却精力过剩"
    }
  }
};
// <<<ELDORIA_NSFW_POOL_END>>>

// <<<ELDORIA_DANGER_POOL_START>>>
const ELDORIA_DANGER_POOL = {
  "version": "1.2.0",
  "description": "Eldoria 森林静默危险状态机事件池（双二次方加速 + 两层无放回配额牌堆 + 危险程度后缀）",
  "rules": {
    "min_active_chapter": 2,
    "freeze_in_afterglow": true,
    "minor_cooldown": 6,
    "minor_quad_coeff": 0.005,
    "major_cooldown": 20,
    "major_quad_coeff": 0.001,
    "major_resets_minor": true,
    "snapshot_keep_max": 60,
    "hint_prefix": "森林突发事件："
  },
  "minor_schedule": {
    "sub_rounds": [
      {
        "fantasy": 3,
        "weather": 1,
        "terrain": 1
      },
      {
        "fantasy": 2,
        "weather": 2,
        "terrain": 1
      },
      {
        "fantasy": 2,
        "weather": 2,
        "terrain": 1
      },
      {
        "fantasy": 2,
        "weather": 1,
        "terrain": 2
      }
    ]
  },
  "minor_groups": {
    "fantasy": {
      "label": "奇幻生态",
      "items": [
        {
          "id": "min_shadowfang",
          "min_chapter": 2,
          "title": "成群影牙兽，危险程度：中~高"
        },
        {
          "id": "min_corrupt_mist",
          "min_chapter": 2,
          "title": "腐化紫雾，危险程度：中~高"
        },
        {
          "id": "min_wild_beast",
          "min_chapter": 2,
          "title": "原生猛兽领地摩擦，危险程度：中~高"
        },
        {
          "id": "min_magic_turbulence",
          "min_chapter": 2,
          "title": "严重魔力乱流，危险程度：中~高"
        },
        {
          "id": "min_holy_pollen",
          "min_chapter": 16,
          "title": "圣光花花粉泛滥，危险程度：中~高"
        },
        {
          "id": "min_corrupt_slime",
          "min_chapter": 100,
          "title": "成群腐化史莱姆，危险程度：中~高"
        },
        {
          "id": "min_whisperer",
          "min_chapter": 112,
          "title": "低语者围困，危险程度：中~高"
        },
        {
          "id": "min_corrupt_vine",
          "min_chapter": 154,
          "title": "腐化藤蔓突袭，危险程度：中~高"
        },
        {
          "id": "min_mirage_ape",
          "min_chapter": 504,
          "title": "幻猿，危险程度：中~高"
        }
      ]
    },
    "weather": {
      "label": "天气",
      "items": [
        {
          "id": "min_heavy_rain",
          "min_chapter": 2,
          "title": "大雨，危险程度：中~高"
        },
        {
          "id": "min_thunderstorm",
          "min_chapter": 2,
          "title": "雷暴，危险程度：中~高"
        },
        {
          "id": "min_gale",
          "min_chapter": 2,
          "title": "狂风，危险程度：中~高"
        },
        {
          "id": "min_unnatural_cold",
          "min_chapter": 2,
          "title": "异寒，危险程度：中~高"
        },
        {
          "id": "min_dense_fog",
          "min_chapter": 2,
          "title": "浓雾，危险程度：中~高"
        },
        {
          "id": "min_hail",
          "min_chapter": 2,
          "title": "冰雹，危险程度：中~高"
        }
      ]
    },
    "terrain": {
      "label": "地形",
      "items": [
        {
          "id": "min_landslide",
          "min_chapter": 2,
          "title": "滑坡，危险程度：中~高"
        },
        {
          "id": "min_cave_in",
          "min_chapter": 2,
          "title": "塌方，危险程度：中~高"
        },
        {
          "id": "min_rockfall",
          "min_chapter": 2,
          "title": "落石，危险程度：中~高"
        },
        {
          "id": "min_mire_pit",
          "min_chapter": 2,
          "title": "泥潭陷坑，危险程度：中~高"
        },
        {
          "id": "min_tree_fall",
          "min_chapter": 2,
          "title": "古木倒塌，危险程度：中~高"
        },
        {
          "id": "min_stream_swell",
          "min_chapter": 2,
          "title": "溪流涨水，危险程度：中~高"
        }
      ]
    }
  },
  "major_schedule": {
    "cycle_rounds": 2
  },
  "major_groups": [
    {
      "id": "maj_patrol_mia",
      "min_chapter": 2,
      "count_per_cycle": 2,
      "title_template": "巡逻同伴失联/求援（{variant}），危险程度：很高~极度危险",
      "variants": [
        {
          "id": "maj_patrol_mia:reen",
          "name": "黎恩",
          "min_chapter": 2
        },
        {
          "id": "maj_patrol_mia:fina",
          "name": "菲娜",
          "min_chapter": 2
        },
        {
          "id": "maj_patrol_mia:alisa",
          "name": "亚莉莎",
          "min_chapter": 5
        },
        {
          "id": "maj_patrol_mia:elise",
          "name": "爱丽榭",
          "min_chapter": 5
        },
        {
          "id": "maj_patrol_mia:laura",
          "name": "劳拉",
          "min_chapter": 6
        },
        {
          "id": "maj_patrol_mia:george",
          "name": "乔治",
          "min_chapter": 6
        },
        {
          "id": "maj_patrol_mia:emma",
          "name": "艾玛",
          "min_chapter": 7
        },
        {
          "id": "maj_patrol_mia:fie",
          "name": "菲",
          "min_chapter": 7
        },
        {
          "id": "maj_patrol_mia:renne",
          "name": "玲",
          "min_chapter": 36
        },
        {
          "id": "maj_patrol_mia:altina",
          "name": "亚尔缇娜",
          "min_chapter": 42
        },
        {
          "id": "maj_patrol_mia:aurelia",
          "name": "奥蕾莉亚",
          "min_chapter": 46
        },
        {
          "id": "maj_patrol_mia:adrian",
          "name": "艾德里安",
          "min_chapter": 49
        },
        {
          "id": "maj_patrol_mia:rain",
          "name": "雷恩",
          "min_chapter": 52
        },
        {
          "id": "maj_patrol_mia:kyle",
          "name": "凯尔",
          "min_chapter": 53
        }
      ]
    },
    {
      "id": "maj_barrier_breach",
      "min_chapter": 2,
      "count_per_cycle": 2,
      "title_template": "营地结界缺口（{variant}），危险程度：很高~极度危险",
      "variants": [
        {
          "id": "maj_barrier_breach:shadowfang",
          "name": "影牙兽",
          "min_chapter": 2
        },
        {
          "id": "maj_barrier_breach:corrupt_slime",
          "name": "腐化史莱姆",
          "min_chapter": 100
        },
        {
          "id": "maj_barrier_breach:whisperer",
          "name": "低语者",
          "min_chapter": 112
        },
        {
          "id": "maj_barrier_breach:corrupt_vine",
          "name": "腐化藤蔓",
          "min_chapter": 154
        },
        {
          "id": "maj_barrier_breach:mirage_ape",
          "name": "幻猿",
          "min_chapter": 504
        },
        {
          "id": "maj_barrier_breach:corrupt_python",
          "name": "腐化巨蟒",
          "min_chapter": 160
        },
        {
          "id": "maj_barrier_breach:shadowfang_alpha",
          "name": "影牙兽首领",
          "min_chapter": 200
        }
      ]
    },
    {
      "id": "maj_water_poison",
      "min_chapter": 2,
      "count_per_cycle": 1,
      "title": "伙伴水源中毒，危险程度：很高~极度危险"
    },
    {
      "id": "maj_black_miasma",
      "min_chapter": 2,
      "count_per_cycle": 2,
      "title": "腐化黑雾封林，危险程度：很高~极度危险"
    },
    {
      "id": "maj_north_invasion",
      "min_chapter": 2,
      "count_per_cycle": 2,
      "title_template": "极北之地（{variant}）入侵，危险程度：很高~极度危险",
      "variants": [
        {
          "id": "maj_north_invasion:white_walker",
          "name": "异鬼",
          "min_chapter": 2
        },
        {
          "id": "maj_north_invasion:frost_giant",
          "name": "霜巨人",
          "min_chapter": 2
        },
        {
          "id": "maj_north_invasion:cryo_golem",
          "name": "冰晶魔像",
          "min_chapter": 2
        },
        {
          "id": "maj_north_invasion:frost_siren",
          "name": "霜妖",
          "min_chapter": 2
        },
        {
          "id": "maj_north_invasion:frost_wyvern",
          "name": "冰霜亚龙",
          "min_chapter": 2
        },
        {
          "id": "maj_north_invasion:frost_scarab",
          "name": "噬寒虫群",
          "min_chapter": 2
        },
        {
          "id": "maj_north_invasion:ice_wolf",
          "name": "白鳞冰狼",
          "min_chapter": 2
        }
      ]
    }
  ]
};
// <<<ELDORIA_DANGER_POOL_END>>>

// --------------------------------------------------------------------
// 静默森林危险状态机纯函数引擎 (双二次方加速 + 两层无放回配额牌堆)
// --------------------------------------------------------------------
function cloneIdMap(map) {
    const out = {};
    if (!map || typeof map !== 'object') return out;
    for (const k of Object.keys(map)) {
        if (Array.isArray(map[k])) {
            out[k] = map[k].map((x) => String(x));
        }
    }
    return out;
}

function cloneStringMap(map) {
    const out = {};
    if (!map || typeof map !== 'object') return out;
    for (const k of Object.keys(map)) {
        out[k] = String(map[k] || '');
    }
    return out;
}

function createEmptyDangerSnapshot() {
    return {
        minor_turns: 0,
        major_turns: 0,
        minor_cat_queue: [],
        last_minor_category: '',
        minor_used_by_group: {},
        minor_last_id_by_group: {},
        major_group_queue: [],
        last_major_group: '',
        major_used_by_group: {},
        major_last_id_by_group: {},
        triggered: null,
        triggered_id: null,
        forest_danger_hint: ''
    };
}

function cloneDangerSnapshot(snap) {
    const base = (snap && typeof snap === 'object') ? snap : {};
    return {
        minor_turns: Math.max(0, parseInt(base.minor_turns, 10) || 0),
        major_turns: Math.max(0, parseInt(base.major_turns, 10) || 0),
        minor_cat_queue: Array.isArray(base.minor_cat_queue) ? base.minor_cat_queue.map((x) => String(x)) : [],
        last_minor_category: String(base.last_minor_category || ''),
        minor_used_by_group: cloneIdMap(base.minor_used_by_group),
        minor_last_id_by_group: cloneStringMap(base.minor_last_id_by_group),
        major_group_queue: Array.isArray(base.major_group_queue) ? base.major_group_queue.map((x) => String(x)) : [],
        last_major_group: String(base.last_major_group || ''),
        major_used_by_group: cloneIdMap(base.major_used_by_group),
        major_last_id_by_group: cloneStringMap(base.major_last_id_by_group),
        triggered: base.triggered === 'minor' || base.triggered === 'major' ? base.triggered : null,
        triggered_id: base.triggered_id ? String(base.triggered_id) : null,
        forest_danger_hint: String(base.forest_danger_hint || '')
    };
}

function computeQuadraticDangerProb(turns, cooldown, coeff) {
    const t = parseInt(turns, 10) || 0;
    const cd = parseInt(cooldown, 10) || 0;
    const c = Number(coeff) || 0;
    if (t <= cd || c <= 0) return 0;
    const delta = t - cd;
    return Math.min(1, c * delta * delta);
}

function pickUniformRandom(arr, rng = Math.random) {
    if (!Array.isArray(arr) || arr.length === 0) return null;
    const r = typeof rng === 'function' ? rng() : Math.random();
    const idx = Math.max(0, Math.min(arr.length - 1, Math.floor(r * arr.length)));
    return arr[idx];
}

function shuffleArrayInPlace(arr, rng = Math.random) {
    for (let i = arr.length - 1; i > 0; i--) {
        const r = typeof rng === 'function' ? rng() : Math.random();
        const j = Math.max(0, Math.min(i, Math.floor(r * (i + 1))));
        const tmp = arr[i];
        arr[i] = arr[j];
        arr[j] = tmp;
    }
    return arr;
}

function enumerateNoAdjacentPerms(countsObj) {
    const keys = Object.keys(countsObj).filter((k) => (parseInt(countsObj[k], 10) || 0) > 0);
    const total = keys.reduce((acc, k) => acc + (parseInt(countsObj[k], 10) || 0), 0);
    const rem = {};
    for (const k of keys) rem[k] = parseInt(countsObj[k], 10) || 0;
    const results = [];
    const current = [];

    function dfs(prev) {
        if (current.length === total) {
            results.push(current.slice());
            return;
        }
        for (const k of keys) {
            if (rem[k] <= 0 || k === prev) continue;
            rem[k] -= 1;
            current.push(k);
            dfs(k);
            current.pop();
            rem[k] += 1;
        }
    }

    dfs('');
    return results;
}

function buildMinorCategoryQueue(subRoundsConfig, lastCategory = '', rng = Math.random) {
    const defaultRounds = [
        { fantasy: 3, weather: 1, terrain: 1 },
        { fantasy: 2, weather: 2, terrain: 1 },
        { fantasy: 2, weather: 2, terrain: 1 },
        { fantasy: 2, weather: 1, terrain: 2 }
    ];
    const rounds = (Array.isArray(subRoundsConfig) && subRoundsConfig.length > 0) ? subRoundsConfig : defaultRounds;

    const roundInfos = rounds.map((cfg) => {
        const perms = enumerateNoAdjacentPerms(cfg);
        const startSet = new Set(perms.map((p) => p[0]));
        const forcedStart = startSet.size === 1 ? Array.from(startSet)[0] : '';
        return { cfg, perms, forcedStart };
    });

    const indices = roundInfos.map((_, idx) => idx);
    let chosenOrder = null;
    for (let attempt = 0; attempt < 24; attempt++) {
        const trial = shuffleArrayInPlace(indices.slice(), rng);
        const firstInfo = roundInfos[trial[0]];
        if (lastCategory && firstInfo.forcedStart && firstInfo.forcedStart === lastCategory) {
            continue;
        }
        let hasAdjacentForcedConflict = false;
        for (let i = 0; i < trial.length - 1; i++) {
            const cur = roundInfos[trial[i]];
            const nxt = roundInfos[trial[i + 1]];
            if (nxt.forcedStart) {
                const canLink = cur.perms.some((p) => p[p.length - 1] !== nxt.forcedStart);
                if (!canLink) {
                    hasAdjacentForcedConflict = true;
                    break;
                }
            }
        }
        if (!hasAdjacentForcedConflict) {
            chosenOrder = trial;
            break;
        }
    }
    if (!chosenOrder) {
        chosenOrder = indices.slice();
        if (lastCategory && roundInfos[chosenOrder[0]].forcedStart === lastCategory) {
            const swapIdx = chosenOrder.findIndex((idx) => roundInfos[idx].forcedStart !== lastCategory);
            if (swapIdx > 0) {
                const tmp = chosenOrder[0];
                chosenOrder[0] = chosenOrder[swapIdx];
                chosenOrder[swapIdx] = tmp;
            }
        }
    }

    const queue = [];
    let prevCat = String(lastCategory || '');
    for (let i = 0; i < chosenOrder.length; i++) {
        const info = roundInfos[chosenOrder[i]];
        const nextInfo = (i + 1 < chosenOrder.length) ? roundInfos[chosenOrder[i + 1]] : null;
        let cands = info.perms.filter((p) => p[0] !== prevCat);
        if (nextInfo && nextInfo.forcedStart) {
            const lookahead = cands.filter((p) => p[p.length - 1] !== nextInfo.forcedStart);
            if (lookahead.length > 0) cands = lookahead;
        }
        if (cands.length === 0) cands = info.perms;
        const pickedPerm = pickUniformRandom(cands, rng) || [];
        for (const cat of pickedPerm) {
            queue.push(cat);
        }
        if (pickedPerm.length > 0) {
            prevCat = pickedPerm[pickedPerm.length - 1];
        }
    }
    return queue;
}

function buildMajorGroupQueue(majorGroups, currentChapter, cycleRounds = 2, lastGroupId = '', rng = Math.random) {
    if (!Array.isArray(majorGroups) || majorGroups.length === 0) return [];
    const chap = parseInt(currentChapter, 10) || 1;
    const roundsCount = Math.max(1, parseInt(cycleRounds, 10) || 2);

    const availGroups = majorGroups.filter((g) => {
        if (!g) return false;
        const gMin = parseInt(g.min_chapter, 10) || 1;
        if (gMin > chap) return false;
        if (Array.isArray(g.variants) && g.variants.length > 0) {
            return g.variants.some((v) => v && (parseInt(v.min_chapter, 10) || gMin) <= chap);
        }
        return true;
    });
    if (availGroups.length === 0) return [];

    const roundBags = Array.from({ length: roundsCount }, () => []);
    const roundIndices = Array.from({ length: roundsCount }, (_, idx) => idx);

    for (const g of availGroups) {
        const count = Math.max(1, parseInt(g.count_per_cycle, 10) || roundsCount);
        if (count >= roundsCount) {
            for (let r = 0; r < roundsCount; r++) {
                roundBags[r].push(String(g.id));
            }
        } else {
            const pickedRounds = shuffleArrayInPlace(roundIndices.slice(), rng).slice(0, count);
            for (const r of pickedRounds) {
                roundBags[r].push(String(g.id));
            }
        }
    }

    const queue = [];
    let prev = String(lastGroupId || '');
    for (const bag of roundBags) {
        if (bag.length === 0) continue;
        shuffleArrayInPlace(bag, rng);
        if (bag.length > 1 && prev && bag[0] === prev) {
            const swapPos = 1 + Math.max(0, Math.min(bag.length - 2, Math.floor((typeof rng === 'function' ? rng() : Math.random()) * (bag.length - 1))));
            const tmp = bag[0];
            bag[0] = bag[swapPos];
            bag[swapPos] = tmp;
        }
        for (const gid of bag) {
            queue.push(gid);
        }
        prev = bag[bag.length - 1];
    }
    return queue;
}

function drawWithoutReplacement(items, usedIds, lastId, currentChapter, rng = Math.random) {
    if (!Array.isArray(items) || items.length === 0) return null;
    const chap = parseInt(currentChapter, 10) || 1;
    const unlocked = items.filter((it) => it && (parseInt(it.min_chapter, 10) || 1) <= chap);
    if (unlocked.length === 0) return null;

    const usedList = Array.isArray(usedIds) ? usedIds.map((x) => String(x)) : [];
    const usedSet = new Set(usedList);
    let remaining = unlocked.filter((it) => !usedSet.has(String(it.id)));
    let nextUsed = usedList.slice();

    if (remaining.length === 0) {
        nextUsed = [];
        remaining = unlocked.slice();
        if (remaining.length > 1 && lastId) {
            const noRepeat = remaining.filter((it) => String(it.id) !== String(lastId));
            if (noRepeat.length > 0) remaining = noRepeat;
        }
    }

    const picked = pickUniformRandom(remaining, rng);
    if (!picked) return null;
    const pickedId = String(picked.id);
    nextUsed.push(pickedId);
    return {
        picked,
        nextUsed,
        nextLastId: pickedId
    };
}

function stepForestDangerState(prevSnap, opts = {}) {
    const pool = (opts.pool && typeof opts.pool === 'object') ? opts.pool : ELDORIA_DANGER_POOL;
    const rules = (pool && pool.rules && typeof pool.rules === 'object') ? pool.rules : {};
    const rng = (typeof opts.rng === 'function') ? opts.rng : Math.random;
    const chap = parseInt(opts.chapter, 10) || 1;
    const inAfterglow = toBool(opts.inAfterglow);

    const minActiveChapter = parseInt(rules.min_active_chapter, 10) || 2;
    const freezeInAfterglow = (rules.freeze_in_afterglow !== undefined) ? !!rules.freeze_in_afterglow : true;
    const minorCooldown = (rules.minor_cooldown !== undefined) ? parseInt(rules.minor_cooldown, 10) : 6;
    const minorQuadCoeff = (rules.minor_quad_coeff !== undefined) ? Number(rules.minor_quad_coeff) : 0.005;
    const majorCooldown = (rules.major_cooldown !== undefined) ? parseInt(rules.major_cooldown, 10) : 20;
    const majorQuadCoeff = (rules.major_quad_coeff !== undefined) ? Number(rules.major_quad_coeff) : 0.001;
    const majorResetsMinor = (rules.major_resets_minor !== undefined) ? !!rules.major_resets_minor : true;
    const hintPrefix = (rules.hint_prefix !== undefined) ? String(rules.hint_prefix) : '森林突发事件：';

    const base = cloneDangerSnapshot(prevSnap);

    // 豁免保护闸：序章（chapter < 2）或章末余韵期冻结计数且不输出提示
    if (chap < minActiveChapter || (freezeInAfterglow && inAfterglow)) {
        return {
            ...base,
            triggered: null,
            triggered_id: null,
            forest_danger_hint: ''
        };
    }

    const nextMinorTurns = base.minor_turns + 1;
    const nextMajorTurns = base.major_turns + 1;

    const pMajor = computeQuadraticDangerProb(nextMajorTurns, majorCooldown, majorQuadCoeff);
    const pMinor = computeQuadraticDangerProb(nextMinorTurns, minorCooldown, minorQuadCoeff);

    const hitMajor = pMajor > 0 && rng() < pMajor;
    const hitMinor = pMinor > 0 && rng() < pMinor;

    if (hitMajor) {
        const majorGroups = Array.isArray(pool.major_groups) ? pool.major_groups : [];
        const cycleRounds = (pool.major_schedule && parseInt(pool.major_schedule.cycle_rounds, 10)) || 2;
        let groupQueue = base.major_group_queue.slice();
        if (groupQueue.length === 0) {
            groupQueue = buildMajorGroupQueue(majorGroups, chap, cycleRounds, base.last_major_group, rng);
        }
        const pickedGroupId = groupQueue.shift();
        const groupObj = majorGroups.find((g) => g && String(g.id) === String(pickedGroupId));
        if (groupObj) {
            const nextMajorUsed = cloneIdMap(base.major_used_by_group);
            const nextMajorLast = cloneStringMap(base.major_last_id_by_group);
            let finalId = String(groupObj.id);
            let finalTitle = String(groupObj.title || '');

            if (Array.isArray(groupObj.variants) && groupObj.variants.length > 0) {
                const subDraw = drawWithoutReplacement(
                    groupObj.variants,
                    nextMajorUsed[finalId] || [],
                    nextMajorLast[finalId] || '',
                    chap,
                    rng
                );
                if (subDraw && subDraw.picked) {
                    nextMajorUsed[finalId] = subDraw.nextUsed;
                    nextMajorLast[finalId] = subDraw.nextLastId;
                    finalId = subDraw.nextLastId;
                    const tpl = String(groupObj.title_template || '{variant}');
                    finalTitle = tpl.replace('{variant}', String(subDraw.picked.name || ''));
                }
            }

            if (finalTitle) {
                return {
                    ...base,
                    minor_turns: majorResetsMinor ? 0 : nextMinorTurns,
                    major_turns: 0,
                    major_group_queue: groupQueue,
                    last_major_group: String(groupObj.id),
                    major_used_by_group: nextMajorUsed,
                    major_last_id_by_group: nextMajorLast,
                    triggered: 'major',
                    triggered_id: finalId,
                    forest_danger_hint: `${hintPrefix}${finalTitle}`
                };
            }
        }
    }

    if (hitMinor) {
        const minorGroups = (pool.minor_groups && typeof pool.minor_groups === 'object') ? pool.minor_groups : {};
        const subRoundsCfg = (pool.minor_schedule && Array.isArray(pool.minor_schedule.sub_rounds)) ? pool.minor_schedule.sub_rounds : null;
        let catQueue = base.minor_cat_queue.slice();
        if (catQueue.length === 0) {
            catQueue = buildMinorCategoryQueue(subRoundsCfg, base.last_minor_category, rng);
        }
        const pickedCat = catQueue.shift();
        const groupObj = pickedCat ? minorGroups[pickedCat] : null;
        if (groupObj && Array.isArray(groupObj.items)) {
            const nextMinorUsed = cloneIdMap(base.minor_used_by_group);
            const nextMinorLast = cloneStringMap(base.minor_last_id_by_group);
            const subDraw = drawWithoutReplacement(
                groupObj.items,
                nextMinorUsed[pickedCat] || [],
                nextMinorLast[pickedCat] || '',
                chap,
                rng
            );
            if (subDraw && subDraw.picked) {
                nextMinorUsed[pickedCat] = subDraw.nextUsed;
                nextMinorLast[pickedCat] = subDraw.nextLastId;
                return {
                    ...base,
                    minor_turns: 0,
                    major_turns: nextMajorTurns,
                    minor_cat_queue: catQueue,
                    last_minor_category: pickedCat,
                    minor_used_by_group: nextMinorUsed,
                    minor_last_id_by_group: nextMinorLast,
                    triggered: 'minor',
                    triggered_id: subDraw.nextLastId,
                    forest_danger_hint: `${hintPrefix}${subDraw.picked.title}`
                };
            }
        }
    }

    return {
        ...base,
        minor_turns: nextMinorTurns,
        major_turns: nextMajorTurns,
        triggered: null,
        triggered_id: null,
        forest_danger_hint: ''
    };
}

function getDangerSnapshotsMap(context) {
    try {
        if (!context || !context.chatMetadata) return null;
        if (!context.chatMetadata._eldoria_danger_snapshots || typeof context.chatMetadata._eldoria_danger_snapshots !== 'object') {
            context.chatMetadata._eldoria_danger_snapshots = {};
        }
        return context.chatMetadata._eldoria_danger_snapshots;
    } catch (_) {
        return null;
    }
}

function findLatestDangerSnapshot(snapshots, maxIdx) {
    if (!snapshots || typeof snapshots !== 'object' || maxIdx < 0) {
        return createEmptyDangerSnapshot();
    }
    let bestIdx = -1;
    let bestSnap = null;
    for (const k of Object.keys(snapshots)) {
        const idx = parseInt(k, 10);
        if (!isNaN(idx) && idx <= maxIdx && idx > bestIdx) {
            bestIdx = idx;
            bestSnap = snapshots[k];
        }
    }
    return bestSnap ? cloneDangerSnapshot(bestSnap) : createEmptyDangerSnapshot();
}

function saveDangerSnapshot(context, msgIdx, snap) {
    const snapshots = getDangerSnapshotsMap(context);
    if (!snapshots || msgIdx < 0) return;
    snapshots[String(msgIdx)] = cloneDangerSnapshot(snap);
    const keepMax = (ELDORIA_DANGER_POOL && ELDORIA_DANGER_POOL.rules && parseInt(ELDORIA_DANGER_POOL.rules.snapshot_keep_max, 10)) || 60;
    const keys = Object.keys(snapshots)
        .map((k) => ({ k, n: parseInt(k, 10) }))
        .filter((x) => !isNaN(x.n))
        .sort((a, b) => a.n - b.n);
    while (keys.length > keepMax) {
        const oldest = keys.shift();
        if (oldest) delete snapshots[oldest.k];
    }
}

function pruneDangerSnapshotsAbove(context, maxIdx) {
    const snapshots = getDangerSnapshotsMap(context);
    if (!snapshots) return;
    for (const k of Object.keys(snapshots)) {
        const idx = parseInt(k, 10);
        if (!isNaN(idx) && idx > maxIdx) {
            delete snapshots[k];
        }
    }
}

const ELDORIA_PARTNER_ORDER = ['凯尔', '乔治', '雷恩', '艾德里安', '多尔金', '哈根'];

// 针对老存档（第300章以后无缝接管）的全局初始近期记录；新开档（<300章）从空队列起步
const ELDORIA_LEGACY_GLOBAL_RECENT = [
    '工坊正入',
    '工作台手交安抚',
    '书房吻耳摸膝',
    '木屋玄关掀裙指交'
];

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
            const m = rawJsonStr.match(new RegExp(`"${key}"\\s*:\\s*"?(\\d+)"?`));
            return m ? parseInt(m[1], 10) : undefined;
        };
        const extractBool = (key) => {
            const m = rawJsonStr.match(new RegExp(`"${key}"\\s*:\\s*(true|false|1|0)`, 'i'));
            if (!m) return undefined;
            const v = m[1].toLowerCase();
            return (v === 'true' || v === '1');
        };
        let intimacyEvents = [];
        try {
            const evMatch = rawJsonStr.match(/"intimacy_events"\s*:\s*(\[[\s\S]*?\])/);
            if (evMatch) {
                const fixedArr = evMatch[1]
                    .replace(/,\s*([}\]])/g, '$1')
                    .replace(/'([^']+)'/g, '"$1"');
                const parsedArr = JSON.parse(fixedArr);
                if (Array.isArray(parsedArr)) intimacyEvents = parsedArr;
            }
        } catch (_) {}

        const fallback = {
            chapter: extractInt('chapter'),
            step: extractInt('step'),
            max_step: extractInt('max_step'),
            is_sandbox_chapter: extractBool('is_sandbox_chapter'),
            is_free_explore: extractBool('is_free_explore'),
            is_fina_alone: extractBool('is_fina_alone'),
            request_next_chapter: extractBool('request_next_chapter'),
            intimacy_events: intimacyEvents
        };
        if (fallback.chapter !== undefined) return fallback;
        return null;
    }
}

function toBool(val) {
    return (val === true || val === 'true' || val === 1 || val === '1');
}

// --------------------------------------------------------------------
// A. 菲娜允许/不允许插入机械锁、本地精确ID/大类双级归类与全历史双层正交期望比调权引擎
// --------------------------------------------------------------------
function cleanIntimacyAct(raw) {
    let s = String(raw || '').trim();
    if (!s) return '';

    // 仅做轻量清洗与“舔穴/クンニ/女方被口 → 舔阴”同义归一，严禁截断字数
    s = s
        .replace(/クンニリングス|クンニ|くんに|女方被口交|女方被口|女被男舔穴|女被男舔|被男方舔穴|被舔穴|被舔阴|跪舔前穴阴蒂|跪舔阴蒂|跪舔花唇|舔穴/g, '舔阴')
        .replace(/[\[\]【】「」『』“”"'‘’《》]/g, '')
        .replace(/^[：:\s]+/, '')
        .replace(/\s+/g, '')
        .replace(/[，,。；;、!！?？~～…·.]+$/g, '');
    return s;
}

function normalizeIntimacyActs(rawEvents) {
    if (!Array.isArray(rawEvents)) return [];
    const out = [];
    for (const item of rawEvents) {
        let raw = '';
        if (typeof item === 'string') {
            raw = item;
        } else if (item && typeof item === 'object') {
            // 兼容对象格式 {"partner":..., "act":...}
            raw = String(item.act || item.play || item.action || '');
        }
        const cleaned = cleanIntimacyAct(raw);
        if (cleaned) out.push(cleaned);
    }
    return out;
}

function pushHistoryAct(arr, val) {
    const clean = cleanIntimacyAct(val);
    if (!clean) return arr;
    arr.push(clean);
    return arr;
}

/**
 * 幂等重放 chat[0..maxIdx] 全部历史楼层中的 intimacy_events，保留完整有序非去重记录供全历史动态调权
 * 划卡 / 重生成 / 删楼 时自动精准回退，全历史权重随之瞬时恢复
 */
function deriveGlobalRecentFromHistory(chat, maxIdx, currentChapter) {
    const chap = parseInt(currentChapter, 10) || 1;
    const globalHistory = (chap >= 300) ? ELDORIA_LEGACY_GLOBAL_RECENT.slice() : [];

    if (Array.isArray(chat) && chat.length > 0 && maxIdx >= 0) {
        const end = Math.min(maxIdx, chat.length - 1);
        for (let i = 0; i <= end; i++) {
            const msg = chat[i];
            if (!msg || msg.is_user || !msg.mes || msg.mes.indexOf('intimacy_events') === -1) continue;
            const parsed = extractMVUFromMessage(msg);
            if (!parsed || !Array.isArray(parsed.intimacy_events) || parsed.intimacy_events.length === 0) continue;
            const acts = normalizeIntimacyActs(parsed.intimacy_events);
            for (const act of acts) {
                pushHistoryAct(globalHistory, act);
            }
        }
    }

    return globalHistory;
}

// --------------------------------------------------------------------
// A2. 本地玩法精确归类器（池子精确/变体匹配 + 严格大类规则 + 精确ID定位）
// --------------------------------------------------------------------
function normalizeNsfwTextForMatch(str) {
    return String(str || '')
        .trim()
        .replace(/舔穴/g, '舔阴')
        .replace(/[（(][^（）()]*[）)]/g, '')
        .replace(/[\[\]【】「」『』“”"'‘’《》\s]/g, '');
}

function stripNsfwMaterialWords(str) {
    return String(str || '').replace(/黑丝|白丝|丝袜|白袜|肉丝|裸足|裸腿|单脚|双脚/g, '');
}

function extractNsfwBigrams(str) {
    const s = normalizeNsfwTextForMatch(str);
    const set = new Set();
    for (let i = 0; i < s.length - 1; i++) {
        set.add(s.slice(i, i + 2));
    }
    return set;
}

let _cachedNsfwPoolIndex = null;
function getNsfwPoolIndex() {
    if (_cachedNsfwPoolIndex) return _cachedNsfwPoolIndex;
    const entries = [];
    const byCategory = {};
    const pools = [
        ['tier2', Array.isArray(ELDORIA_NSFW_POOL.tier2_non_penetrative) ? ELDORIA_NSFW_POOL.tier2_non_penetrative : []],
        ['tier3', Array.isArray(ELDORIA_NSFW_POOL.tier3_penetrative) ? ELDORIA_NSFW_POOL.tier3_penetrative : []],
        ['multi', Array.isArray(ELDORIA_NSFW_POOL.multi_overlay) ? ELDORIA_NSFW_POOL.multi_overlay : []]
    ];
    for (const [poolName, list] of pools) {
        for (const it of list) {
            if (!it || !it.id || !it.name) continue;
            const fullNorm = normalizeNsfwTextForMatch(it.name);
            const stripped = stripNsfwMaterialWords(fullNorm);
            const variants = new Set([fullNorm, stripped]);
            if (fullNorm.includes('/')) {
                const parts = fullNorm.split('/');
                variants.add(parts.join(''));
                if (parts.length === 2) {
                    variants.add(parts[0]);
                    variants.add(parts[1]);
                }
            }
            const entry = {
                id: it.id,
                name: it.name,
                pool: poolName,
                category: it.category || '',
                fullNorm,
                stripped,
                variants: Array.from(variants).filter(v => v.length >= 3),
                nameBigrams: extractNsfwBigrams(it.name)
            };
            entries.push(entry);
            const key = `${poolName}:${entry.category}`;
            if (!byCategory[key]) byCategory[key] = [];
            byCategory[key].push(entry);
        }
    }
    _cachedNsfwPoolIndex = { entries, byCategory };
    return _cachedNsfwPoolIndex;
}

// 严格专属特征正则表（严禁放入大类泛词，避免错判与误锁无辜条目）
const NSFW_ITEM_STRICT_HINTS = {
    // foot
    t2_foot_under_table: /桌下|隔裤/,
    t2_foot_toes_sole: /脚趾|脚心|龟头/,
    t2_foot_sit_top_man_lying: /女坐男躺|上位/,
    t2_foot_ankle_cross: /脚踝|交叉/,
    t2_foot_trampling: /踩踏|站立.*踩/,
    t2_foot_wall_stand: /靠墙/,
    t2_foot_reverse: /反向|背对/,
    t2_foot_crossed_legs: /二郎腿/,
    t2_foot_side_recline: /侧卧|托腮/,
    t2_foot_lap_kiss: /搭膝|吻足背/,
    t2_foot_sit_double: /双足|面对面/,
    // thigh_butt
    t2_thigh_side_rub: /侧卧|夹腿摩擦/,
    t2_thigh_lap_sit: /坐男方腿|坐.*腿上|椅|沙发/,
    t2_thigh_prone_back: /趴姿|伏趴|臀沟/,
    t2_thigh_supine_clamp: /仰躺|半靠|并腿|腿交/,
    t2_thigh_stand_lift: /站立|单腿架起|腿根/,
    // paizuri
    t2_paizuri_kneel: /跪姿/,
    t2_paizuri_prone: /趴姿|俯身/,
    t2_paizuri_nipple_tease: /乳尖/,
    t2_paizuri_naizuri: /贴胸/,
    t2_paizuri_lying: /躺姿|跨跪胸腹/,
    t2_paizuri_straddle_thighs: /跪跨大腿/,
    t2_paizuri_69: /69/,
    t2_paizuri_mouth_combo: /乳口并用/,
    t2_armpit_rub: /腋交/,
    // oral
    t2_oral_deep_swallow: /深喉|吞精|咽精/,
    t2_oral_open_mouth_tongue: /吐舌|接精/,
    t2_oral_under_table: /桌下/,
    t2_oral_curtain_corner: /帘后|暗角|门后|货箱/,
    t2_oral_still_suck: /静置|含吻|含着不动/,
    t2_oral_lying_prone: /仰躺|伏卧腿间/,
    t2_oral_upside_down: /仰面|垂头|膝枕/,
    t2_oral_edging_tease: /寸止|边缘/,
    t2_oral_kneel_gaze: /跪姿|跪着|凝视|跪在/,
    // handjob
    t2_hand_lap_kiss: /跨坐|深吻/,
    t2_hand_nursing: /授乳|吮乳/,
    t2_hand_whisper: /并肩|贴耳|低语/,
    t2_hand_cloak_cover: /盲区|遮挡|斗篷|袖摆|隐秘/,
    t2_water_secret: /水下|温泉|浴池/,
    // frottage
    t2_frottage_stand_entrance: /站立|靠墙|穴口/,
    t2_frottage_behind_clamp: /背后|夹腿/,
    t2_frottage_lap_straddle: /跨坐|腿上/,
    // reverse_finger
    t2_reverse_table_sit: /抱坐|桌面|高台/,
    t2_reverse_rear_bend: /俯身|桌沿|从后/,
    t2_reverse_kneel_front: /单膝跪|正面舔阴/,
    t2_reverse_pretend_sleep: /装睡|半梦/,
    t2_reverse_side_knee_clamp: /侧卧|弓腰/,
    t2_reverse_facesit_pussy: /跨坐.*脸|坐脸/,
    t2_reverse_tongue_finger: /舔阴.*(?:指|双指)|指交.*舔阴|双重/,
    t2_reverse_69: /69/,
    t2_reverse_mutual_masturbation: /自慰/,
    t2_reverse_fingering: /指交|双指|敏感点|敏感处|按揉/,
    // rimming
    t2_rimming_facesit: /跨坐.*脸|坐脸/,
    t2_rimming_table_bend: /趴桌/,
    t2_rimming_bed_kneel: /跪趴/,
    t2_rimming_supine_legs_up: /仰躺|抬腿/,
    t2_rimming_anal_finger: /后穴指交|扩张/,
    // missionary
    t3_missionary_bed_edge_stand: /床沿站立|站立正入/,
    t3_missionary_legs_up: /抬腿/,
    t3_missionary_mating_press: /压腿|屈膝/,
    t3_missionary_leg_lock: /盘腰|锁紧/,
    t3_missionary_closed_legs: /并腿/,
    t3_missionary_tender: /传教士|垫腰|覆身|仰躺结合|正面正入|正入/,
    // foot_sex
    t3_footlick_table: /桌面/,
    t3_footlick_bed_edge: /床沿/,
    t3_foot_missionary_face: /踩脸/,
    t3_foot_missionary_chest: /踩胸/,
    t3_foot_cowgirl_chest: /骑乘|女上位|搭胸/,
    t3_footlick_missionary: /正面.*舔足|仰躺.*舔足|舔吻.*脚/,
    // cowgirl
    t3_cowgirl_reverse: /反向/,
    t3_cowgirl_grinding: /前倾|慢磨/,
    t3_cowgirl_amazon: /亚马逊|压腿反攻/,
    t3_cowgirl_front: /正面骑乘|女上位|跨坐/,
    // seated
    t3_seated_back_to_chest: /背靠|后入/,
    t3_seated_face_to_face: /面对面|坐抱/,
    // side
    t3_side_scissor: /剪刀位/,
    t3_face_side_entry: /面对面|抬腿/,
    t3_pretend_sleep_entry: /装睡/,
    t3_spooning_side: /背对/,
    // standing
    t3_standing_back_carry_display: /羞耻展示/,
    t3_standing_back_carry: /背面火车便当/,
    t3_standing_carry_wall: /正面火车便当|火车便当/,
    t3_standing_front_wall: /抵墙|正面/,
    t3_standing_rear_one_leg: /背靠|托单腿|后入/,
    // table
    t3_window_view_entry: /窗前|窗台|露台/,
    t3_mirror_view_entry: /对镜|镜/,
    t3_table_edge_front: /桌面|台面|工作台|书桌/,
    // doggy
    t3_prone_flat_back: /趴卧|平躺/,
    t3_prone_cushion_doggy: /跪趴|软垫|床榻/,
    t3_standing_doggy_lowfreq: /站立|扶物/,
    // water
    t3_water_float_entry: /温泉|水下|浴池|河畔/,
    // anal
    t3_anal_kneel_doggy: /跪趴/,
    t3_anal_prone_flat: /俯趴|平躺/,
    t3_anal_side_spoon: /侧卧|侧入/,
    t3_anal_supine_legs_up: /仰躺|抬腿|正面/,
    t3_anal_cowgirl: /骑乘|女上位/,
    t3_anal_seated_back: /坐姿|背靠/
};

function resolveBestNsfwItemInCategory(raw, poolName, category) {
    const { byCategory } = getNsfwPoolIndex();
    const candidates = byCategory[`${poolName}:${category}`] || [];
    if (candidates.length === 0) return null;
    if (candidates.length === 1) return candidates[0];

    const rawBigrams = extractNsfwBigrams(raw);
    let best = null;
    let bestScore = 0;

    for (const e of candidates) {
        let score = 0;
        const hintRe = NSFW_ITEM_STRICT_HINTS[e.id];
        if (hintRe && hintRe.test(raw)) score += 10;
        for (const bg of rawBigrams) {
            if (e.nameBigrams.has(bg)) score += 2;
        }
        if (score > bestScore) {
            bestScore = score;
            best = e;
        }
    }
    return (best && bestScore >= 4) ? best : null;
}

function isCompositeNsfwAct(raw) {
    if (!/[与和及并+、]/.test(raw)) return false;
    const { entries } = getNsfwPoolIndex();
    const norm = normalizeNsfwTextForMatch(raw);
    if (entries.some(e => e.fullNorm === norm)) return false;
    const groups = [
        /后入|正入|侧入|结合|骑乘|女上位|传教士|抽送|内射|深顶|火车便当|肛交/,
        /口交|深喉|吞精|咽精|含吮|含吻|口爆/,
        /手交|手动套弄|掌心手交|撸管/,
        /足交|踩踏|踩弄|踩揉|脚趾|脚心|脚踝|裸足|白袜/,
        /乳交|夹胸|腋交/,
        /素股/,
        /股交|腿交|夹腿摩擦/,
        /舔阴|舔穴|指交|双指|自慰/,
        /舔菊|后穴指交|后穴扩张/
    ];
    let hit = 0;
    for (const g of groups) {
        if (g.test(raw)) hit++;
    }
    return hit >= 2;
}

function matchNsfwPoolExactOrClose(raw) {
    const { entries } = getNsfwPoolIndex();
    const norm = normalizeNsfwTextForMatch(raw);
    const stripped = stripNsfwMaterialWords(norm);
    if (!norm) return null;

    for (const e of entries) {
        if (e.fullNorm === norm || (stripped.length >= 4 && e.stripped === stripped)) {
            return { pool: e.pool, category: e.category, itemId: e.id, itemName: e.name, method: 'exact_pool' };
        }
    }

    let best = null;
    let bestScore = 0;
    for (const e of entries) {
        const rawIsSil = /剪影/.test(norm);
        if (rawIsSil !== e.category.startsWith('silhouette_')) continue;
        const rawHasPen = /结合|正入|后入|侧入|深插|深顶|抽送|内射|骑乘|肛交/.test(norm);
        if (rawHasPen && e.pool === 'tier2') continue;
        for (const v of e.variants) {
            if (v === norm || (stripped.length >= 4 && v === stripped)) {
                return { pool: e.pool, category: e.category, itemId: e.id, itemName: e.name, method: 'variant_pool' };
            }
            if (norm.length >= 4 && v.includes(norm)) {
                const sc = norm.length / v.length;
                if (sc >= 0.55 && sc > bestScore) {
                    bestScore = sc;
                    best = { pool: e.pool, category: e.category, itemId: e.id, itemName: e.name, method: 'substr_pool' };
                }
            } else if (v.length >= 4 && norm.includes(v)) {
                const sc = v.length / norm.length;
                if (sc >= 0.6 && sc > bestScore) {
                    bestScore = sc;
                    best = { pool: e.pool, category: e.category, itemId: e.id, itemName: e.name, method: 'superstr_pool' };
                }
            }
        }
    }
    return best;
}

function classifyNsfwByRules(raw) {
    const s = cleanIntimacyAct(raw);
    const results = [];
    const add = (poolName, category, reason) => {
        if (!results.some(r => r.pool === poolName && r.category === category)) {
            const resolved = (poolName === 'none') ? null : resolveBestNsfwItemInCategory(s, poolName, category);
            results.push({
                pool: poolName,
                category,
                itemId: resolved ? resolved.id : null,
                itemName: resolved ? resolved.name : null,
                method: `rule:${reason}`
            });
        }
    };

    if (/剪影|隔帘透影|窗影|屏风影/.test(s)) {
        if (/夹击|双穴|围侍|多人|3P|轮流/.test(s)) {
            add('multi', 'silhouette_multi', 'sil_multi');
            return results;
        }
        if (/后入|正入|侧入|骑乘|坐抱|火车便当|传教士|结合|抵墙抬腿|肛交/.test(s)) {
            add('tier3', 'silhouette_pen', 'sil_pen');
            return results;
        }
        add('tier2', 'silhouette_nonpen', 'sil_nonpen');
        return results;
    }

    if (/二女一男|双女|双人|两人|三穴|双穴|双管齐下|双龙|夹心|前后夹击|前口后入|三人|围侍|轮流|轮番|轮换|接力|另一人|两根|第三人|3P|4P|群交|齐开|同舔|各踩一人|一口一手|左右双手同时|双线分工|旁侧|头侧|(?:前方|后方|正面).*\+.*\s*(?:前方|后方|正面|旁侧|另一人)|(?:\+|与).*前方(?:口交|乳交|舔阴|深喉|深吻)/.test(s)) {
        if (/二女一男|双女/.test(s)) add('multi', 'ffm_combo', 'multi_ffm');
        else if (/三人|围侍|三穴|接力|轮番|主动作/.test(s)) add('multi', 'relay_surround', 'multi_relay');
        else if (/轮换不同非插入|各踩一人|双线分工|上下同时爱抚|素股.*口交|一口一手|左右双手同时|双龙|两根|前方口交.*舔阴/.test(s)) add('multi', 'nonpen_combo', 'multi_nonpen');
        else if (/骑乘|正入|仰躺|仰卧|正面.*结合|坐抱|69.*插入|坐姿背靠.*吻乳/.test(s) && !/从后环抱/.test(s)) add('multi', 'front_ride_combo', 'multi_front');
        else if (/双穴|双管齐下|后入|跪趴|侧入|侧卧进入|肛交|菊穴|夹击|夹心|背后托抱|从后环抱/.test(s)) add('multi', 'back_sandwich', 'multi_back');
        else add('multi', 'nonpen_combo', 'multi_nonpen');
        return results;
    }

    const hasPenSignal = /正入|后入|侧入|结合|插入|深插|深顶|抽送|内射|骑乘|女上位|传教士|火车便当|肛交|走后门|亚马逊位|剪刀位|坐抱|托单腿|抵墙抬腿|(?:桌面|台面).*仰躺/.test(s);
    let matchedFootSex = false;
    if (hasPenSignal) {
        if (/肛交|走后门|(?:后穴|菊穴|后庭).*(?:插|入|顶|结合)/.test(s)) add('tier3', 'anal', 'pen_anal');
        else if (/舔足|脚趾|脚心|踩脸|踩胸|搭胸|足控|捧脚/.test(s)) {
            add('tier3', 'foot_sex', 'pen_foot_sex');
            matchedFootSex = true;
        } else if (/温泉|水下|浴池|河畔/.test(s)) add('tier3', 'water', 'pen_water');
        else if (/火车便当|抵墙抬腿|站立背靠|站立正面|托单腿|抱操|悬空/.test(s)) add('tier3', 'standing', 'pen_standing');
        else if (/窗前|对镜|(?:桌面|台面).*(?:仰躺|正面|结合)/.test(s)) add('tier3', 'table', 'pen_table');
        else if (/面对面坐抱|坐姿背靠|坐抱|莲花坐/.test(s)) add('tier3', 'seated', 'pen_seated');
        else if (/女上位|骑乘|亚马逊位|跨坐.*(?:内射|结合|深顶|摇|插)/.test(s)) add('tier3', 'cowgirl', 'pen_cowgirl');
        else if (/侧卧|侧入|剪刀位|汤匙|装睡.*结合/.test(s)) add('tier3', 'side', 'pen_side');
        else if (/后入|跪趴|趴卧平躺|狗爬|背入|扶物后/.test(s)) add('tier3', 'doggy', 'pen_doggy');
        else if (/正入|传教士|深插|仰躺结合|正面.*结合|覆身.*抽送|抽送|床沿.*(?:正入|仰躺|结合)|深入结合|压腿|并腿|盘腰/.test(s)) add('tier3', 'missionary', 'pen_missionary');
    }

    const checkNonPen = !hasPenSignal || /[与和及并+、]/.test(s);
    if (checkNonPen) {
        if (/舔菊|后穴指交|后穴扩张|扩肛|舔.*(?:后穴|菊)/.test(s)) add('tier2', 'rimming', 'np_rimming');
        if (!matchedFootSex && /足交|踩踏|踩弄|踩揉|脚趾|脚心|脚踝.*套弄|裸足|白袜|(?:双足|单脚|双脚).*(?:踩|蹭|交|挑逗|磨)/.test(s)) add('tier2', 'foot', 'np_foot');
        if (/乳交|夹胸|乳尖扫|贴胸滑蹭|乳口并用|腋交/.test(s)) add('tier2', 'paizuri', 'np_paizuri');
        if (/素股|穴口.*磨|花唇.*磨/.test(s)) add('tier2', 'frottage', 'np_frottage');
        if (/股交|腿交|腿根蹭|夹腿摩擦|大腿缝|臀沟/.test(s)) add('tier2', 'thigh_butt', 'np_thigh_butt');
        if (/口交|深喉|吞精|咽精|含吮|含吻|吹箫|口爆|接精|舔茎|手口交替/.test(s)) add('tier2', 'oral', 'np_oral');
        if (/舔阴|指交|双指|抠挖|按揉敏感|敏感处|自慰|69/.test(s)) add('tier2', 'reverse_finger', 'np_reverse_finger');
        if (/手交|手动套弄|掌心手交|撸管|手口交替/.test(s) || (!results.some(r => r.category === 'foot') && /套弄/.test(s))) add('tier2', 'handjob', 'np_handjob');
    }

    if (results.length === 0 && /揉胸|托揉胸|抚胸|亲吻|吮乳|吻耳|摸膝|拥吻|摸腿|爱抚/.test(s)) {
        add('none', 'light_foreplay', 'light_foreplay');
    }

    return results;
}

function classifyIntimacyAct(raw) {
    const s = cleanIntimacyAct(raw);
    if (!s) return [];
    if (!isCompositeNsfwAct(s)) {
        const exact = matchNsfwPoolExactOrClose(s);
        if (exact) return [exact];
    }
    const ruleHits = classifyNsfwByRules(s);
    if (ruleHits.length > 0) return ruleHits;
    const fallback = matchNsfwPoolExactOrClose(s);
    if (fallback) return [fallback];
    return [];
}

/**
 * 基于完整历史记录实时构建单池全历史账本与双层正交期望比算权器
 * 1. 大类层：按当前可抽子池的静态权重计算理论期望，按 (E+α)/(C+α)^γ 调权并硬封顶，尊重静态配比且防止场景项霸屏
 * 2. 小项层：仅在所属大类内部按组内精确命中总次数计算期望比（大类 0 次时保持中性 1.0，杜绝双重膨胀）
 * 3. 短期层：近 6 次小项冷却 + 近 1/2 次大类防连庄，阻断追平连击
 */
function buildDynamicPoolProfile(allActs, poolName, rulesOrLegacyWindow = {}, maybeRules = null) {
    const rules = (typeof rulesOrLegacyWindow === 'object' && rulesOrLegacyWindow !== null)
        ? rulesOrLegacyWindow
        : ((maybeRules && typeof maybeRules === 'object') ? maybeRules : {});

    const numOr = (val, fallback) => (typeof val === 'number' && !isNaN(val) && val > 0) ? val : fallback;
    const intOr = (val, fallback) => {
        const n = parseInt(val, 10);
        return (!isNaN(n) && n >= 0) ? n : fallback;
    };
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    const getBaseW = (it) => (it && typeof it.weight === 'number' && it.weight > 0) ? it.weight : 1.0;

    const itemCooldownN = intOr(rules.item_cooldown_recent, 6);
    const catAlpha = numOr(rules.cat_smooth_alpha, 2.0);
    const catPower = numOr(rules.cat_balance_power, 1.8);
    const catMin = numOr(rules.cat_mult_min, 0.12);
    const catMax = numOr(rules.cat_mult_max, 2.8);
    const itemBeta = numOr(rules.item_smooth_beta, 0.6);
    const itemPower = numOr(rules.item_balance_power, 1.8);
    const itemMin = numOr(rules.item_mult_min, 0.12);
    const itemMax = numOr(rules.item_mult_max, 3.5);
    const itemZeroBonus = numOr(rules.item_zero_bonus, 1.4);
    const shortLast1Mult = numOr(rules.short_cat_last1_mult, 0.04);
    const shortLast2Mult = numOr(rules.short_cat_last2_mult, 0.25);

    const poolHits = [];
    if (Array.isArray(allActs)) {
        for (const rawAct of allActs) {
            const classified = classifyIntimacyAct(rawAct);
            for (const hit of classified) {
                if (hit.pool === poolName) {
                    poolHits.push({ ...hit, raw: cleanIntimacyAct(rawAct) });
                }
            }
        }
    }

    const catCounts = {};
    const itemCounts = {};
    for (const h of poolHits) {
        if (h.category) {
            catCounts[h.category] = (catCounts[h.category] || 0) + 1;
        }
        if (h.itemId) {
            itemCounts[h.itemId] = (itemCounts[h.itemId] || 0) + 1;
        }
    }

    const recentItemSlice = itemCooldownN > 0 ? poolHits.slice(-itemCooldownN) : [];
    const cooldownIds = new Set();
    const cooldownNames = [];
    for (const h of recentItemSlice) {
        if (h.itemId) cooldownIds.add(h.itemId);
        if (h.itemName) cooldownNames.push(h.itemName);
        else if (h.raw) cooldownNames.push(h.raw);
    }

    const last1Cat = poolHits.length >= 1 ? (poolHits[poolHits.length - 1].category || null) : null;
    const last2Cat = poolHits.length >= 2 ? (poolHits[poolHits.length - 2].category || null) : null;

    const getShortTermMultiplier = (cat) => {
        if (!cat) return 1.0;
        if (cat === last1Cat) return shortLast1Mult;
        if (cat === last2Cat) return shortLast2Mult;
        return 1.0;
    };

    const createScopeEvaluator = (scopeItems) => {
        const catBaseW = {};
        const catItemTotal = {};
        let totalBaseW = 0;

        if (Array.isArray(scopeItems)) {
            for (const it of scopeItems) {
                if (!it || !it.name) continue;
                const w = getBaseW(it);
                const c = it.category || '';
                if (c) {
                    catBaseW[c] = (catBaseW[c] || 0) + w;
                    if (it.id) {
                        catItemTotal[c] = (catItemTotal[c] || 0) + (itemCounts[it.id] || 0);
                    }
                }
                totalBaseW += w;
            }
        }

        let scopeCatTotal = 0;
        for (const c of Object.keys(catBaseW)) {
            scopeCatTotal += (catCounts[c] || 0);
        }

        const getCategoryMultiplier = (cat) => {
            if (!cat || scopeCatTotal <= 0 || totalBaseW <= 0 || !catBaseW[cat]) return 1.0;
            const expected = scopeCatTotal * (catBaseW[cat] / totalBaseW);
            const actual = catCounts[cat] || 0;
            const ratio = (expected + catAlpha) / (actual + catAlpha);
            return clamp(Math.pow(ratio, catPower), catMin, catMax);
        };

        const getItemMultiplier = (it) => {
            if (!it || !it.id) return 1.0;
            const c = it.category || '';
            const cItemTotal = c ? (catItemTotal[c] || 0) : 0;
            if (cItemTotal <= 0 || !c || !catBaseW[c]) return 1.0;
            const expected = cItemTotal * (getBaseW(it) / catBaseW[c]);
            const actual = itemCounts[it.id] || 0;
            const ratio = (expected + itemBeta) / (actual + itemBeta);
            let mult = clamp(Math.pow(ratio, itemPower), itemMin, itemMax);
            if (actual === 0) {
                mult *= itemZeroBonus;
            }
            return mult;
        };

        const getCombinedMultiplier = (it) => {
            const c = it ? (it.category || '') : '';
            return getCategoryMultiplier(c) * getItemMultiplier(it) * getShortTermMultiplier(c);
        };

        return {
            scopeCatTotal,
            totalBaseW,
            catBaseW,
            catItemTotal,
            getCategoryMultiplier,
            getItemMultiplier,
            getShortTermMultiplier,
            getCombinedMultiplier
        };
    };

    return {
        poolName,
        poolHits,
        totalHits: poolHits.length,
        cooldownIds,
        cooldownNames,
        catCounts,
        itemCounts,
        uniqueItemCount: Object.keys(itemCounts).length,
        last1Cat,
        last2Cat,
        getShortTermMultiplier,
        createScopeEvaluator
    };
}

/**
 * 纯机械渲染 菲娜允许/不允许插入名单（极简无多余解释）
 */
function formatIntimacyLedger(currentChapter) {
    const chap = parseInt(currentChapter, 10) || 1;
    const profiles = ELDORIA_NSFW_POOL.partner_profiles || {};
    const allowed = [];
    const disallowed = [];

    for (const name of ELDORIA_PARTNER_ORDER) {
        const prof = profiles[name] || {};
        const unlockChap = parseInt(prof.penetration_unlock_chapter, 10) || 9999;
        if (chap >= unlockChap) {
            allowed.push(name);
        } else {
            disallowed.push(name);
        }
    }

    const lines = [
        '【菲娜插入许可】（其他女生自主判断是否愿意插入）',
        `- 菲娜允许插入：${allowed.length > 0 ? allowed.join('、') : '无'}`,
        `- 菲娜不允许插入：${disallowed.length > 0 ? disallowed.join('、') : '无'}`
    ];
    return lines.join('\n');
}

function isNameInCooldown(itemName, cooldownList) {
    if (!itemName || !Array.isArray(cooldownList) || cooldownList.length === 0) return false;
    const norm = normalizeNsfwTextForMatch(itemName);
    for (const c of cooldownList) {
        const cs = normalizeNsfwTextForMatch(c);
        if (!cs) continue;
        if (norm === cs || (cs.length >= 4 && norm.includes(cs)) || (norm.length >= 4 && cs.includes(norm))) return true;
    }
    return false;
}

/**
 * 加权不放回随机抽取（全历史双层正交期望比 + 精确 itemId 冷却 + 短期防连击 + 优先不同大类）
 */
function pickWeightedDistinct(items, count, profileOrCooldown = null, usedNamesSet = new Set(), boostFn = null) {
    if (!Array.isArray(items) || items.length === 0 || count <= 0) return [];
    const available = items.filter(it => it && it.name && !usedNamesSet.has(it.name));

    const isProfile = profileOrCooldown && typeof profileOrCooldown === 'object' && !Array.isArray(profileOrCooldown);
    const cooldownIds = isProfile && profileOrCooldown.cooldownIds instanceof Set ? profileOrCooldown.cooldownIds : null;
    const cooldownNames = isProfile
        ? (Array.isArray(profileOrCooldown.cooldownNames) ? profileOrCooldown.cooldownNames : [])
        : (Array.isArray(profileOrCooldown) ? profileOrCooldown : []);
    // 基于传入的完整子池 items 构建期望比评估器（不受同回合前序已抽 usedNames 扰动）
    const evaluator = (isProfile && typeof profileOrCooldown.createScopeEvaluator === 'function')
        ? profileOrCooldown.createScopeEvaluator(items)
        : null;
    const legacyGetCatMult = (!evaluator && isProfile && typeof profileOrCooldown.getCategoryMultiplier === 'function')
        ? profileOrCooldown.getCategoryMultiplier
        : null;

    const isInCooldown = (it) => {
        if (cooldownIds && it.id && cooldownIds.has(it.id)) return true;
        if (isNameInCooldown(it.name, cooldownNames)) return true;
        return false;
    };

    let candidates = available.filter(it => !isInCooldown(it));
    let useCooldownFallback = false;
    if (candidates.length < count) {
        candidates = available.slice();
        useCooldownFallback = true;
    }

    const picked = [];
    const usedCats = new Set();

    for (let k = 0; k < count && candidates.length > 0; k++) {
        let pool = candidates.filter(it => !it.category || !usedCats.has(it.category));
        if (pool.length === 0) pool = candidates;

        let totalW = 0;
        const weights = pool.map(it => {
            let w = (typeof it.weight === 'number' && it.weight > 0) ? it.weight : 1.0;
            if (evaluator) w *= evaluator.getCombinedMultiplier(it);
            else if (legacyGetCatMult) w *= legacyGetCatMult(it.category);
            if (useCooldownFallback && isInCooldown(it)) w *= 0.05;
            if (typeof boostFn === 'function') w *= boostFn(it);
            if (w <= 0 || isNaN(w)) w = 0.0001;
            totalW += w;
            return w;
        });

        let r = Math.random() * totalW;
        let chosen = pool[pool.length - 1];
        for (let idx = 0; idx < pool.length; idx++) {
            r -= weights[idx];
            if (r <= 0) {
                chosen = pool[idx];
                break;
            }
        }

        picked.push(chosen);
        usedNamesSet.add(chosen.name);
        if (chosen.category) usedCats.add(chosen.category);
        candidates = candidates.filter(it => it.id !== chosen.id && it.name !== chosen.name);
    }

    return picked;
}

/**
 * 每回合真随机洗牌抽取（全历史双层正交期望比静默调权，不向AI暴露任何历史列表）
 * 非插入 3 个 + 插入 5 个（4体位 + 1高阶改玩非插入）+ 如果发生群交事件 3 个
 */
function rollNsfwPlayHint(globalHistory, currentChapter) {
    const chap = parseInt(currentChapter, 10) || 1;
    const rules = ELDORIA_NSFW_POOL.shuffle_rules || {};
    const nonPenCount = parseInt(rules.non_penetrative_candidates, 10) || 3;
    const penPosCount = parseInt(rules.penetrative_position_candidates, 10) || 4;
    const penDetourCount = parseInt(rules.penetrative_detour_candidates, 10) || 1;
    const multiCount = parseInt(rules.multi_candidates, 10) || 3;

    const tier2 = Array.isArray(ELDORIA_NSFW_POOL.tier2_non_penetrative) ? ELDORIA_NSFW_POOL.tier2_non_penetrative : [];
    const tier3 = Array.isArray(ELDORIA_NSFW_POOL.tier3_penetrative) ? ELDORIA_NSFW_POOL.tier3_penetrative : [];
    const multi = Array.isArray(ELDORIA_NSFW_POOL.multi_overlay) ? ELDORIA_NSFW_POOL.multi_overlay : [];
    const allActs = Array.isArray(globalHistory) ? globalHistory : [];
    const usedNames = new Set();

    const tier2Profile = buildDynamicPoolProfile(allActs, 'tier2', rules);
    const tier3Profile = buildDynamicPoolProfile(allActs, 'tier3', rules);
    const multiProfile = buildDynamicPoolProfile(allActs, 'multi', rules);

    // 1. 非插入（3个）：从未允许插入前的收敛池 (unlocked_only !== true) 中按全历史双层期望比抽 3 个不同大类
    const restrainedPool = tier2.filter(it => !it.unlocked_only);
    const nonPenPicks = pickWeightedDistinct(restrainedPool, nonPenCount, tier2Profile, usedNames);

    // 2. 插入（5个）：4 个插入体位 + 1 个更放开的高阶改玩非插入（大幅加权 unlocked_only === true）
    const penPositions = pickWeightedDistinct(tier3, penPosCount, tier3Profile, usedNames);
    const unlockedDetour = pickWeightedDistinct(
        tier2,
        penDetourCount,
        tier2Profile,
        usedNames,
        (it) => (it.unlocked_only ? 1.8 : 1.0)
    );
    const penDisplay = penPositions.map(it => `[${it.name}]`);
    for (const det of unlockedDetour) {
        penDisplay.push(`[改玩非插入：${det.name}]`);
    }

    // 3. 如果发生群交事件（3个）：若尚无任何允许插入对象（<284章）则只抽非插入多人，否则全量抽 3 个
    const anyAllowed = chap >= 284;
    const multiPool = anyAllowed ? multi : multi.filter(it => !it.require_penetrated);
    const multiPicks = pickWeightedDistinct(multiPool, multiCount, multiProfile, usedNames);

    const lines = [
        '【随机玩法备用池】（当剧情需要NSFW时可选，不需要则忽略）',
        `- 非插入：${nonPenPicks.map(it => `[${it.name}]`).join(' / ')}`,
        `- 插入：${penDisplay.join(' / ')}`,
        `- 如果发生群交事件：${multiPicks.map(it => `[${it.name}]`).join(' / ')}`
    ];
    return lines.join('\n');
}

/**
 * 纯函数：根据章节属性与进度自动推导余韵沉淀状态
 */
function computeIsAfterglow(isSandbox, step, maxStep) {
    if (toBool(isSandbox)) return false;
    const s = parseInt(step, 10);
    const ms = parseInt(maxStep, 10);
    return !isNaN(ms) && ms > 0 && !isNaN(s) && s >= ms;
}

/**
 * 纯函数：下一章剧本按进度门控预载引信
 * - 常规章节：推进至 2/3（step * 3 >= max_step * 2）或进入余韵沉淀后才返回「第N+1章」，避免提前剧透下一章
 * - 固有沙盒章节（step=0/max_step=0）：自由探索开启时保持未解锁，关闭自由探索准备回主线时放行
 */
function formatNextChapterAnchor(vars) {
    const chap = parseInt(vars && vars.chapter, 10);
    const nextChap = (!isNaN(chap) && chap > 0) ? (chap + 1) : 2;
    const isSandbox = toBool(vars && vars.is_sandbox_chapter);
    const isFreeExplore = toBool(vars && vars.is_free_explore);
    const inAfterglow = toBool(vars && vars.in_afterglow);
    const step = parseInt(vars && vars.step, 10);
    const maxStep = parseInt(vars && vars.max_step, 10);

    let shouldPreload = false;
    if (isSandbox) {
        shouldPreload = !isFreeExplore;
    } else if (inAfterglow) {
        shouldPreload = true;
    } else if (!isNaN(maxStep) && maxStep > 0 && !isNaN(step) && step * 3 >= maxStep * 2) {
        shouldPreload = true;
    }

    return shouldPreload ? `第${nextChap}章` : '未解锁';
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

function stripThinkingBlocks(text) {
    if (!text) return '';
    return String(text).replace(/<(?:think|thinking|thought)>[\s\S]*?<\/(?:think|thinking|thought)>/gi, '');
}

function findLastRegexCapture(text, regex) {
    if (!text) return null;
    let last = null;
    let m;
    while ((m = regex.exec(text)) !== null) {
        if (m[1]) last = m[1];
    }
    return last;
}

function extractMVUFromMessage(msg) {
    if (!msg || msg.is_user || !msg.mes) return null;
    const cleaned = stripThinkingBlocks(msg.mes);
    const raw =
        findLastRegexCapture(cleaned, /```\s*(?:json)?(?::)?mvu\s*([\s\S]*?)\s*```/gi) ||
        findLastRegexCapture(cleaned, /<mvu>([\s\S]*?)<\/mvu>/gi) ||
        findLastRegexCapture(cleaned, /(?:json)?(?::)?mvu\s*(\{[\s\S]*?\})/gi);
    if (!raw) return null;
    const parsed = safeParseMVU(raw);
    if (!parsed || parsed.chapter === undefined) return null;
    return parsed;
}

function computePostFloorState(aiData, opts = {}) {
    const aiChapter = parseInt(aiData.chapter, 10);
    const parsedStep = parseInt(aiData.step, 10);
    const parsedMax = parseInt(aiData.max_step, 10);

    const currentChapter = (!isNaN(aiChapter) && aiChapter > 0)
        ? aiChapter
        : ((!isNaN(opts.fallbackChapter) && opts.fallbackChapter > 0) ? opts.fallbackChapter : 1);

    const isSandbox = toBool(aiData.is_sandbox_chapter);
    const requestNext = toBool(aiData.request_next_chapter);
    const effectiveFreeExplore = toBool(aiData.is_free_explore);
    const effectiveFinaAlone = (aiData.is_fina_alone !== undefined)
        ? toBool(aiData.is_fina_alone)
        : !!opts.fallbackFinaAlone;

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
                    is_free_explore: false,
                    is_fina_alone: false,
                    in_afterglow: false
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
                in_afterglow: false
            }
        };
    }

    const fallbackStep = (!isNaN(opts.fallbackStep) && opts.fallbackStep >= 0) ? opts.fallbackStep : 0;
    const finalStep = !isNaN(parsedStep) ? parsedStep : fallbackStep;
    const finalMax = !isNaN(parsedMax) ? parsedMax : 0;
    const isAfterglow = computeIsAfterglow(false, finalStep, finalMax);
    const isChapterCompleted = isAfterglow && (!effectiveFreeExplore || requestNext);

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
                in_afterglow: false
            }
        };
    }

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
            in_afterglow: isAfterglow
        }
    };
}

function deriveStateFromHistory(chat, maxIdx) {
    if (!Array.isArray(chat) || chat.length === 0 || maxIdx < 0) return null;
    const start = Math.min(maxIdx, chat.length - 1);
    for (let i = start; i >= 0; i--) {
        const parsed = extractMVUFromMessage(chat[i]);
        if (parsed) {
            const result = computePostFloorState(parsed, {
                fallbackFinaAlone: false
            });
            const globalHistory = deriveGlobalRecentFromHistory(chat, i, result.vars.chapter);
            result.vars.intimacy_ledger = formatIntimacyLedger(result.vars.chapter);
            return {
                sourceMsgIdx: i,
                aiData: parsed,
                result: result,
                globalHistory: globalHistory
            };
        }
    }
    return null;
}

// --------------------------------------------------------------------
// 0. 酒馆助手变量读写适配层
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
        String(a.next_chapter_anchor || '') === String(b.next_chapter_anchor || '') &&
        String(a.intimacy_ledger || '') === String(b.intimacy_ledger || '')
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

        const merged = { ...current, ...payload };
        delete payload.intimacy_global_recent;
        delete payload.eldoria_explore_mode;
        payload.in_afterglow = computeIsAfterglow(merged.is_sandbox_chapter, merged.step, merged.max_step);
        payload.next_chapter_anchor = formatNextChapterAnchor(merged);

        const effChapter = parseInt(merged.chapter, 10) || 1;
        if (payload.intimacy_ledger === undefined) {
            payload.intimacy_ledger = formatIntimacyLedger(effChapter);
        }
        const context = getSTContext();
        if (payload.nsfw_play_hint === undefined && !current.nsfw_play_hint) {
            const chat = (context && Array.isArray(context.chat)) ? context.chat : [];
            const effGlobalHistory = deriveGlobalRecentFromHistory(chat, chat.length - 1, effChapter);
            payload.nsfw_play_hint = rollNsfwPlayHint(effGlobalHistory, effChapter);
        }
        if (payload.forest_danger_hint === undefined && current.forest_danger_hint === undefined) {
            payload.forest_danger_hint = '';
        }

        const optChat = { type: 'chat' };
        let updated = false;

        try {
            if (context && context.chatMetadata) {
                const nextMetaVars = { ...(context.chatMetadata.variables || {}), ...payload };
                delete nextMetaVars.intimacy_global_recent;
                delete nextMetaVars.eldoria_explore_mode;
                context.chatMetadata.variables = nextMetaVars;
                updated = true;
            }
        } catch (e) {
            console.warn('[Eldoria] 同步写入内存 chatMetadata 异常:', e);
        }

        const delVarFn = (typeof TavernHelper !== 'undefined' && typeof TavernHelper.deleteVariable === 'function')
            ? TavernHelper.deleteVariable
            : (typeof deleteVariable === 'function' ? deleteVariable : null);
        if (delVarFn) {
            for (const obsoleteKey of ['intimacy_global_recent', 'eldoria_explore_mode']) {
                try {
                    await delVarFn(obsoleteKey, optChat);
                } catch (_) {}
            }
        }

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

        try {
            if (context && context.chatMetadata) {
                const nextMetaVars = { ...(context.chatMetadata.variables || {}), ...payload };
                delete nextMetaVars.intimacy_global_recent;
                delete nextMetaVars.eldoria_explore_mode;
                context.chatMetadata.variables = nextMetaVars;
                if (typeof context.saveMetadata === 'function') {
                    await context.saveMetadata();
                }
                updated = true;
            }
        } catch (e) {
            console.warn('[Eldoria] 持久化 chatMetadata 异常:', e);
        }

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

function notifyEldoria(type, message, title = 'Eldoria 状态机') {
    try {
        if (typeof toastr !== 'undefined' && typeof toastr[type] === 'function') {
            toastr[type](message, title, {
                timeOut: 8000,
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
// 1. 快捷按钮同步与楼层直达引擎
// --------------------------------------------------------------------
const SCRIPT_BUTTONS = [
    { name: '跳转楼层', visible: true },
    { name: '状态查询', visible: true },
    { name: '加载变量', visible: true },
    { name: '进入下一章', visible: true }
];

function getPrimaryDoc() {
    try {
        if (typeof window !== 'undefined' && window.top && window.top.document && window.top.document.getElementById('chat')) {
            return window.top.document;
        }
    } catch (_) {}
    try {
        if (typeof window !== 'undefined' && window.parent && window.parent.document && window.parent.document.getElementById('chat')) {
            return window.parent.document;
        }
    } catch (_) {}
    try {
        if (typeof document !== 'undefined' && document) {
            return document;
        }
    } catch (_) {}
    return null;
}

function ensureScriptButtons() {
    try {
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

        if (!replaceFn) return;
        const currentBtns = getFn ? getFn() : [];
        const isMatched = Array.isArray(currentBtns)
            && currentBtns.length === SCRIPT_BUTTONS.length
            && SCRIPT_BUTTONS.every((btn, idx) => currentBtns[idx] && currentBtns[idx].name === btn.name && currentBtns[idx].visible === btn.visible);
        if (!isMatched) {
            replaceFn(SCRIPT_BUTTONS.map(b => ({ ...b })));
        }
    } catch (e) {
        console.warn('[Eldoria-Buttons] 同步按钮栏失败:', e);
    }
}

async function runSlashCommand(cmd) {
    if (typeof triggerSlash === 'function') {
        return await triggerSlash(cmd);
    }
    if (typeof TavernHelper !== 'undefined' && typeof TavernHelper.triggerSlash === 'function') {
        return await TavernHelper.triggerSlash(cmd);
    }
    const ctx = getSTContext();
    if (ctx && typeof ctx.executeSlashCommandsWithOptions === 'function') {
        return await ctx.executeSlashCommandsWithOptions(cmd);
    }
    if (ctx && typeof ctx.executeSlashCommands === 'function') {
        return await ctx.executeSlashCommands(cmd);
    }
    throw new Error('未检测到 SillyTavern Slash 命令执行接口');
}

function parseFloorInput(rawInput, maxId) {
    const cleaned = String(rawInput === undefined || rawInput === null ? '' : rawInput)
        .replace(/[０-９]/g, ch => String.fromCharCode(ch.charCodeAt(0) - 0xFEE0))
        .trim();
    if (!cleaned) {
        return { ok: false, error: '请输入目标楼层号' };
    }
    const lower = cleaned.toLowerCase();
    if (['顶部', '顶', '首楼', '第一楼', 'top', 'first', 'start'].includes(lower)) {
        return { ok: true, id: 0 };
    }
    if (['底部', '底', '末楼', '最新', '最后', 'bottom', 'last', 'latest', 'end'].includes(lower)) {
        return { ok: true, id: maxId };
    }
    const stripped = cleaned.replace(/^[#＃第\s]+/, '').replace(/[楼层\s]+$/, '');
    if (!/^\d+$/.test(stripped)) {
        return { ok: false, error: `无效楼层格式，请输入 0 ~ ${maxId} 的整数（可带 #）` };
    }
    const num = parseInt(stripped, 10);
    if (isNaN(num) || num < 0 || num > maxId) {
        return { ok: false, error: `楼层超出范围，有效范围：#0 ~ #${maxId}` };
    }
    return { ok: true, id: num };
}

function getLoadedFloorRange(doc) {
    const result = { firstId: null, lastId: null, loadedCount: 0, currentViewId: null };
    if (!doc) return result;
    const chatEl = doc.getElementById('chat');
    if (!chatEl) return result;
    const nodes = chatEl.querySelectorAll('.mes[mesid]');
    if (!nodes || nodes.length === 0) return result;

    result.loadedCount = nodes.length;
    const firstAttr = parseInt(nodes[0].getAttribute('mesid'), 10);
    const lastAttr = parseInt(nodes[nodes.length - 1].getAttribute('mesid'), 10);
    if (!isNaN(firstAttr)) result.firstId = firstAttr;
    if (!isNaN(lastAttr)) result.lastId = lastAttr;

    try {
        const chatRect = chatEl.getBoundingClientRect();
        for (let i = 0; i < nodes.length; i++) {
            const rect = nodes[i].getBoundingClientRect();
            if (rect.bottom > chatRect.top + 24) {
                const mid = parseInt(nodes[i].getAttribute('mesid'), 10);
                if (!isNaN(mid)) result.currentViewId = mid;
                break;
            }
        }
    } catch (_) {}
    return result;
}

function buildFloorPreviewText(msg, idx) {
    if (!msg) return `#${idx}`;
    const speaker = msg.name || (msg.is_user ? '玩家' : 'AI');
    const raw = String(msg.mes || '');
    const chapMatch = raw.match(/当前章节\|([^\r\n<]{1,42})/);
    const chapPart = chapMatch ? chapMatch[1].trim() : '';
    const body = raw
        .replace(/<(?:think|thinking|thought)>[\s\S]*?<\/(?:think|thinking|thought)>/gi, ' ')
        .replace(/<overall>[\s\S]*?<\/overall>/gi, ' ')
        .replace(/```[\s\S]*?```/g, ' ')
        .replace(/<[^>]+>/g, ' ')
        .replace(/[*_`>#~]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    const snippet = body.length > 34 ? (body.slice(0, 34) + '…') : body;
    const parts = [`#${idx}`, speaker];
    if (chapPart) parts.push(chapPart);
    if (snippet) parts.push(snippet);
    return parts.join(' · ');
}

function collectChapterFloorAnchors(chat) {
    const anchors = [];
    if (!Array.isArray(chat) || chat.length === 0) return anchors;
    let lastKey = '';
    for (let i = 0; i < chat.length; i++) {
        const msg = chat[i];
        if (!msg || msg.is_user || !msg.mes) continue;
        const text = String(msg.mes);
        let label = '';
        let key = '';
        const mTitle = text.match(/当前章节\|([^\r\n<]{1,50})/);
        if (mTitle && mTitle[1]) {
            label = mTitle[1].trim();
            const mNum = label.match(/第\s*(\d+)\s*章/);
            key = mNum ? ('ch_' + mNum[1]) : label;
        } else {
            const mJson = text.match(/"chapter"\s*:\s*(\d+)/);
            if (mJson && mJson[1]) {
                key = 'ch_' + mJson[1];
                label = `第${mJson[1]}章`;
            }
        }
        if (key && key !== lastKey) {
            lastKey = key;
            anchors.push({ mesId: i, label });
        }
    }
    return anchors;
}

function scrollAndHighlightFloor(doc, targetId, smooth = true, repinAfterLoad = false) {
    if (!doc) return false;
    const chatEl = doc.getElementById('chat');
    const targetEl = doc.querySelector(`#chat .mes[mesid="${targetId}"]`);
    if (!chatEl || !targetEl) return false;

    const doScroll = (useSmooth) => {
        const elNow = doc.querySelector(`#chat .mes[mesid="${targetId}"]`);
        if (!elNow) return;
        const elRect = elNow.getBoundingClientRect();
        const chatRect = chatEl.getBoundingClientRect();
        const top = Math.max(0, elRect.top - chatRect.top + chatEl.scrollTop - 8);
        chatEl.scrollTo({ top, behavior: useSmooth ? 'smooth' : 'auto' });
    };

    doScroll(smooth);

    const prevOutline = targetEl.style.outline;
    const prevShadow = targetEl.style.boxShadow;
    const prevTransition = targetEl.style.transition;
    targetEl.style.transition = 'box-shadow 0.25s ease, outline 0.25s ease';
    targetEl.style.outline = '2px solid rgba(245, 185, 66, 0.92)';
    targetEl.style.boxShadow = '0 0 18px rgba(245, 185, 66, 0.48)';
    setTimeout(() => {
        targetEl.style.outline = prevOutline;
        targetEl.style.boxShadow = prevShadow;
        setTimeout(() => { targetEl.style.transition = prevTransition; }, 300);
    }, 2200);

    if (repinAfterLoad) {
        let userInteracted = false;
        const onInteract = () => { userInteracted = true; };
        chatEl.addEventListener('wheel', onInteract, { passive: true, once: true });
        chatEl.addEventListener('touchstart', onInteract, { passive: true, once: true });
        chatEl.addEventListener('pointerdown', onInteract, { passive: true, once: true });

        setTimeout(() => { if (!userInteracted) doScroll(false); }, 260);
        setTimeout(() => { if (!userInteracted) doScroll(false); }, 650);
        setTimeout(() => {
            chatEl.removeEventListener('wheel', onInteract);
            chatEl.removeEventListener('touchstart', onInteract);
            chatEl.removeEventListener('pointerdown', onInteract);
        }, 900);
    }

    return true;
}

async function jumpToFloor(targetId) {
    const context = getSTContext();
    const chat = (context && Array.isArray(context.chat)) ? context.chat : [];
    if (chat.length === 0) {
        notifyEldoria('warning', '当前聊天暂无可跳转的楼层。', '跳转楼层');
        return false;
    }
    const maxId = chat.length - 1;
    if (typeof targetId !== 'number' || isNaN(targetId) || targetId < 0 || targetId > maxId) {
        notifyEldoria('error', `楼层号无效，有效范围：#0 ~ #${maxId}`, '跳转楼层');
        return false;
    }

    const doc = getPrimaryDoc();
    const alreadyEl = doc ? doc.querySelector(`#chat .mes[mesid="${targetId}"]`) : null;
    if (alreadyEl) {
        scrollAndHighlightFloor(doc, targetId, true, false);
        notifyEldoria('success', `已直达 #${targetId} 楼（共 ${chat.length} 层）`, '跳转楼层');
        return true;
    }

    const range = getLoadedFloorRange(doc);
    const needCount = (range.firstId !== null && targetId < range.firstId) ? (range.firstId - targetId) : 0;
    if (needCount > 100) {
        notifyEldoria('info', `正在补加载 ${needCount} 层并跳转至 #${targetId} 楼，请稍候…`, '跳转楼层');
    }

    try {
        await runSlashCommand(`/chat-jump ${targetId}`);
    } catch (e) {
        console.warn('[Eldoria-Jump] /chat-jump 执行异常，尝试补加载回退:', e);
        if (needCount > 0) {
            await runSlashCommand(`/chat-show-more ${needCount + 5}`);
        }
    }

    await new Promise(resolve => setTimeout(resolve, 100));
    let el = doc ? doc.querySelector(`#chat .mes[mesid="${targetId}"]`) : null;
    if (!el && needCount > 0) {
        try {
            await runSlashCommand(`/chat-show-more ${needCount + 5}`);
            await new Promise(resolve => setTimeout(resolve, 140));
            el = doc ? doc.querySelector(`#chat .mes[mesid="${targetId}"]`) : null;
        } catch (_) {}
    }

    if (el) {
        scrollAndHighlightFloor(doc, targetId, false, true);
        notifyEldoria('success', `已直达 #${targetId} 楼（共 ${chat.length} 层）`, '跳转楼层');
        return true;
    }

    notifyEldoria('warning', `未能定位到 #${targetId} 楼，请重试或刷新聊天视图。`, '跳转楼层');
    return false;
}

function openFloorJumpDialog() {
    const context = getSTContext();
    const chat = (context && Array.isArray(context.chat)) ? context.chat : [];
    if (chat.length === 0) {
        notifyEldoria('warning', '当前聊天暂无可跳转的楼层。', '跳转楼层');
        return;
    }

    const maxId = chat.length - 1;
    const doc = getPrimaryDoc();
    const range = getLoadedFloorRange(doc);

    if (!doc || !doc.body || typeof doc.createElement !== 'function') {
        const raw = prompt(
            `【跳转指定楼层】\n当前共 ${chat.length} 层（#0 ~ #${maxId}，与消息旁 #数字 一致）\n请输入目标楼层号（输入 底部 可回最新楼）：`,
            String(range.currentViewId !== null ? range.currentViewId : maxId)
        );
        if (raw === null) return;
        const parsed = parseFloorInput(raw, maxId);
        if (!parsed.ok) {
            notifyEldoria('error', parsed.error, '跳转楼层');
            return;
        }
        jumpToFloor(parsed.id);
        return;
    }

    const OVERLAY_ID = 'st-state-machine-floor-jump-overlay';
    const existing = doc.getElementById(OVERLAY_ID);
    if (existing) existing.remove();

    const overlay = doc.createElement('div');
    overlay.id = OVERLAY_ID;
    overlay.style.cssText = [
        'position:fixed', 'inset:0', 'z-index:999999',
        'background:rgba(10,12,18,0.68)', 'backdrop-filter:blur(4px)',
        'display:flex', 'align-items:center', 'justify-content:center',
        'padding:16px', 'box-sizing:border-box'
    ].join(';');

    const card = doc.createElement('div');
    card.style.cssText = [
        'width:min(440px,92vw)', 'background:#1b1f2a', 'color:#edf2f7',
        'border:1px solid rgba(255,255,255,0.16)', 'border-radius:12px',
        'box-shadow:0 18px 48px rgba(0,0,0,0.55)', 'padding:16px 18px',
        'font-family:inherit', 'font-size:14px', 'line-height:1.5',
        'box-sizing:border-box'
    ].join(';');

    const header = doc.createElement('div');
    header.style.cssText = 'display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;';
    const titleEl = doc.createElement('div');
    titleEl.textContent = '🧭 跳转指定楼层';
    titleEl.style.cssText = 'font-size:16px;font-weight:700;letter-spacing:0.3px;';
    const closeBtn = doc.createElement('button');
    closeBtn.type = 'button';
    closeBtn.textContent = '×';
    closeBtn.title = '关闭 (Esc)';
    closeBtn.style.cssText = 'background:transparent;border:none;color:#a0aec0;font-size:22px;line-height:1;cursor:pointer;padding:2px 6px;border-radius:6px;';
    header.appendChild(titleEl);
    header.appendChild(closeBtn);
    card.appendChild(header);

    const metaLine = doc.createElement('div');
    const loadedInfo = (range.firstId !== null && range.lastId !== null)
        ? `已加载 #${range.firstId} ~ #${range.lastId}`
        : '视图待加载';
    const viewInfo = (range.currentViewId !== null) ? ` ｜ 当前约 #${range.currentViewId}` : '';
    metaLine.textContent = `共 ${chat.length} 层（#0 ~ #${maxId}）｜ ${loadedInfo}${viewInfo}`;
    metaLine.style.cssText = 'font-size:12px;color:#9aa7bd;margin-bottom:12px;';
    card.appendChild(metaLine);

    const inputRow = doc.createElement('div');
    inputRow.style.cssText = 'display:flex;gap:8px;margin-bottom:8px;';
    const input = doc.createElement('input');
    input.type = 'text';
    input.setAttribute('inputmode', 'numeric');
    input.placeholder = `输入楼层号（0 ~ ${maxId}，如 120 或 #120）`;
    input.style.cssText = [
        'flex:1', 'min-width:0', 'padding:9px 11px', 'border-radius:8px',
        'border:1px solid rgba(255,255,255,0.2)', 'background:#11141c',
        'color:#ffffff', 'font-size:14px', 'outline:none', 'box-sizing:border-box'
    ].join(';');

    const goBtn = doc.createElement('button');
    goBtn.type = 'button';
    goBtn.textContent = '直达';
    goBtn.style.cssText = [
        'padding:9px 16px', 'border-radius:8px', 'border:none',
        'background:#3b82f6', 'color:#ffffff', 'font-weight:600',
        'font-size:14px', 'cursor:pointer', 'white-space:nowrap'
    ].join(';');

    inputRow.appendChild(input);
    inputRow.appendChild(goBtn);
    card.appendChild(inputRow);

    const previewLine = doc.createElement('div');
    previewLine.style.cssText = 'min-height:36px;font-size:12px;color:#cbd5e1;background:rgba(255,255,255,0.04);border-radius:8px;padding:7px 10px;margin-bottom:10px;word-break:break-all;';
    previewLine.textContent = '提示：输入与消息旁 #数字 一致的楼层号，按回车立即直达。';
    card.appendChild(previewLine);

    const anchors = collectChapterFloorAnchors(chat);
    if (anchors.length > 0) {
        const chapRow = doc.createElement('div');
        chapRow.style.cssText = 'display:flex;align-items:center;gap:8px;margin-bottom:10px;';
        const chapLabel = doc.createElement('span');
        chapLabel.textContent = '按章节定位';
        chapLabel.style.cssText = 'font-size:12px;color:#9aa7bd;white-space:nowrap;';
        const chapSelect = doc.createElement('select');
        chapSelect.style.cssText = [
            'flex:1', 'min-width:0', 'padding:6px 8px', 'border-radius:7px',
            'border:1px solid rgba(255,255,255,0.16)', 'background:#11141c',
            'color:#edf2f7', 'font-size:12px', 'outline:none'
        ].join(';');

        const placeholderOpt = doc.createElement('option');
        placeholderOpt.value = '';
        placeholderOpt.textContent = `选择章节首楼（已检测到 ${anchors.length} 个章节节点）`;
        chapSelect.appendChild(placeholderOpt);

        for (const a of anchors) {
            const opt = doc.createElement('option');
            opt.value = String(a.mesId);
            opt.textContent = `#${a.mesId} · ${a.label}`;
            chapSelect.appendChild(opt);
        }

        chapSelect.addEventListener('change', () => {
            if (chapSelect.value !== '') {
                input.value = chapSelect.value;
                updatePreview();
                input.focus();
            }
        });

        chapRow.appendChild(chapLabel);
        chapRow.appendChild(chapSelect);
        card.appendChild(chapRow);
    }

    const actionRow = doc.createElement('div');
    actionRow.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;';

    const makeQuickBtn = (label, bg, onClick) => {
        const btn = doc.createElement('button');
        btn.type = 'button';
        btn.textContent = label;
        btn.style.cssText = [
            'flex:1', 'min-width:110px', 'padding:7px 10px', 'border-radius:8px',
            'border:1px solid rgba(255,255,255,0.14)', `background:${bg}`,
            'color:#e2e8f0', 'font-size:12px', 'cursor:pointer', 'white-space:nowrap'
        ].join(';');
        btn.addEventListener('click', onClick);
        return btn;
    };

    const cleanupAndClose = () => {
        doc.removeEventListener('keydown', onKeyDown, true);
        overlay.remove();
    };

    const updatePreview = () => {
        const val = input.value.trim();
        if (!val) {
            previewLine.style.color = '#cbd5e1';
            previewLine.textContent = '提示：输入与消息旁 #数字 一致的楼层号，按回车立即直达。';
            return;
        }
        const parsed = parseFloorInput(val, maxId);
        if (!parsed.ok) {
            previewLine.style.color = '#f87171';
            previewLine.textContent = parsed.error;
            return;
        }
        const id = parsed.id;
        const snippet = buildFloorPreviewText(chat[id], id);
        let loadHint = '✅ 已加载，瞬间直达';
        if (range.firstId !== null && id < range.firstId) {
            const need = range.firstId - id;
            loadHint = need > 150
                ? `⏳ 需补加载 ${need} 层，加载可能稍慢（看完可点「精简重载回底」释放内存）`
                : `⚡ 需补加载 ${need} 层，快速直达`;
        }
        previewLine.style.color = '#cbd5e1';
        previewLine.textContent = `${snippet}\n${loadHint}`;
        previewLine.style.whiteSpace = 'pre-line';
    };

    const submitJump = async () => {
        const parsed = parseFloorInput(input.value, maxId);
        if (!parsed.ok) {
            previewLine.style.color = '#f87171';
            previewLine.textContent = parsed.error;
            input.focus();
            return;
        }
        cleanupAndClose();
        await jumpToFloor(parsed.id);
    };

    const onKeyDown = (ev) => {
        if (ev.key === 'Escape') {
            ev.preventDefault();
            cleanupAndClose();
        }
    };

    actionRow.appendChild(makeQuickBtn('⬆️ 顶部 (#0)', '#262c3a', async () => {
        cleanupAndClose();
        await jumpToFloor(0);
    }));
    actionRow.appendChild(makeQuickBtn(`⬇️ 底部 (#${maxId})`, '#262c3a', async () => {
        cleanupAndClose();
        await jumpToFloor(maxId);
    }));
    if (range.loadedCount > 80) {
        actionRow.appendChild(makeQuickBtn('🔄 精简重载回底', '#33293f', async () => {
            cleanupAndClose();
            try {
                await runSlashCommand('/chat-reload');
                notifyEldoria('success', '已重新精简加载最新楼层并回到底部。', '跳转楼层');
            } catch (e) {
                notifyEldoria('error', '重载失败: ' + (e.message || e), '跳转楼层');
            }
        }));
    }
    card.appendChild(actionRow);

    overlay.appendChild(card);
    doc.body.appendChild(overlay);

    closeBtn.addEventListener('click', cleanupAndClose);
    overlay.addEventListener('click', (ev) => {
        if (ev.target === overlay) cleanupAndClose();
    });
    input.addEventListener('input', updatePreview);
    input.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter') {
            ev.preventDefault();
            submitJump();
        }
    });
    goBtn.addEventListener('click', submitJump);
    doc.addEventListener('keydown', onKeyDown, true);

    setTimeout(() => {
        try {
            input.focus();
            input.select();
        } catch (_) {}
    }, 30);
}

if (typeof getButtonEvent === 'function' && typeof eventOn === 'function') {
    eventOn(getButtonEvent('跳转楼层'), () => {
        try {
            openFloorJumpDialog();
        } catch (err) {
            console.error('[Eldoria-Button] 跳转楼层失败:', err);
            notifyEldoria('error', '跳转楼层异常: ' + (err.message || err), '跳转楼层');
        }
    });

    eventOn(getButtonEvent('状态查询'), async () => {
        try {
            const vars = getEldoriaVars();
            const c = parseInt(vars.chapter || 1, 10);
            const s = vars.step || 0;
            const ms = vars.max_step || 0;
            const isFree = toBool(vars.is_free_explore);
            const exploreStatus = isFree ? '🍃 自由探索中（AI主导）' : '⚔️ 主线推进中（AI主导）';
            const sb = toBool(vars.is_sandbox_chapter) ? '🗺️ 固有沙盒漫游' : '常规章节';
            const nextAnchor = formatNextChapterAnchor({
                chapter: c,
                step: s,
                max_step: ms,
                is_sandbox_chapter: toBool(vars.is_sandbox_chapter),
                is_free_explore: isFree,
                in_afterglow: toBool(vars.in_afterglow)
            });
            const ledgerHtml = String(vars.intimacy_ledger || formatIntimacyLedger(c)).replace(/\n/g, '<br/>');
            let rawHint = vars.nsfw_play_hint;
            if (!rawHint) {
                const context = getSTContext();
                const chat = (context && Array.isArray(context.chat)) ? context.chat : [];
                rawHint = rollNsfwPlayHint(deriveGlobalRecentFromHistory(chat, chat.length - 1, c), c);
            }
            const hintHtml = String(rawHint).replace(/\n/g, '<br/>');

            notifyEldoria(
                'info',
                `【当前章节】：第 ${c} 章 ｜ 进度：${s} / ${ms} 条<br/>` +
                `【当前模式】：${exploreStatus} ｜ ${sb} ｜ 下一章：${nextAnchor}<br/>` +
                `<hr style="margin:6px 0;opacity:0.35;"/>` +
                `${ledgerHtml}<br/>` +
                `<hr style="margin:6px 0;opacity:0.35;"/>` +
                `${hintHtml}`,
                'Eldoria 实时状态卡'
            );
            ensureScriptButtons();
        } catch (err) {
            console.error('[Eldoria-Button] 状态查询失败:', err);
        }
    });

    eventOn(getButtonEvent('加载变量'), async () => {
        try {
            const context = getSTContext();
            const chat = (context && Array.isArray(context.chat)) ? context.chat : [];
            const currentVars = getEldoriaVars();

            const derived = deriveStateFromHistory(chat, chat.length - 1);

            if (!derived) {
                const defaultChap = currentVars.chapter || 1;
                const inputChap = prompt('【Eldoria 变量初始化】\n未能从近期消息中扫描到 mvu 状态块。\n请输入您当前正游玩的章节物理编号（纯数字）：', defaultChap);
                if (inputChap === null) return;

                const chapterNum = parseInt(inputChap.trim(), 10);
                if (isNaN(chapterNum) || chapterNum <= 0) {
                    notifyEldoria('error', '输入的章节编号必须是大于0的纯数字！', 'Eldoria 状态机');
                    return;
                }

                const globalHistory = deriveGlobalRecentFromHistory([], -1, chapterNum);
                const fallbackVars = {
                    chapter: chapterNum,
                    step: 0,
                    max_step: 0,
                    is_sandbox_chapter: false,
                    is_free_explore: false,
                    is_fina_alone: false,
                    in_afterglow: false,
                    intimacy_ledger: formatIntimacyLedger(chapterNum),
                    nsfw_play_hint: rollNsfwPlayHint(globalHistory, chapterNum),
                    forest_danger_hint: ''
                };

                await updateEldoriaVars(fallbackVars);
                ensureScriptButtons();
                notifyEldoria('success', `未能检测到历史状态，已手动初始化至第 ${chapterNum} 章！<br/>许可表与随机玩法已同步刷新。`, 'Eldoria 状态机');
                return;
            }

            const dangerSnap = findLatestDangerSnapshot(getDangerSnapshotsMap(context), derived.sourceMsgIdx);
            const newVars = {
                ...derived.result.vars,
                nsfw_play_hint: rollNsfwPlayHint(derived.globalHistory, derived.result.vars.chapter),
                forest_danger_hint: dangerSnap.forest_danger_hint
            };
            await updateEldoriaVars(newVars);
            ensureScriptButtons();
            const exploreStatus = newVars.is_free_explore ? '🍃 自由探索中（AI主导）' : '⚔️ 主线推进中（AI主导）';

            notifyEldoria(
                'success',
                `成功从 #${derived.sourceMsgIdx} 楼恢复变量！<br/>` +
                `【当前章节】：第 ${newVars.chapter} 章 ｜ 进度：${newVars.step} / ${newVars.max_step} 条<br/>` +
                `【当前模式】：${exploreStatus}`,
                'Eldoria 状态机'
            );
            console.log(`[Eldoria-Button] >>> 成功从 #${derived.sourceMsgIdx} 楼加载变量:`, newVars);
        } catch (err) {
            console.error('[Eldoria-Button] 加载变量失败:', err);
            notifyEldoria('error', '加载变量失败: ' + (err.message || err), 'Eldoria 状态机');
        }
    });

    eventOn(getButtonEvent('进入下一章'), async () => {
        try {
            const vars = getEldoriaVars();
            const prevChapter = parseInt(vars.chapter || 1, 10);
            const nextChapter = prevChapter + 1;
            const context = getSTContext();
            const chat = (context && Array.isArray(context.chat)) ? context.chat : [];
            const globalHistory = deriveGlobalRecentFromHistory(chat, chat.length - 1, nextChapter);

            await updateEldoriaVars({
                chapter: nextChapter,
                step: 0,
                max_step: 0,
                is_sandbox_chapter: false,
                is_free_explore: false,
                is_fina_alone: false,
                in_afterglow: false,
                intimacy_ledger: formatIntimacyLedger(nextChapter),
                nsfw_play_hint: rollNsfwPlayHint(globalHistory, nextChapter),
                forest_danger_hint: ''
            });

            ensureScriptButtons();
            notifyEldoria('success', `已成功流转至第 ${nextChapter} 章！世界书、插入许可与玩法洗牌已同步更新。`, 'Eldoria 状态机');
            console.log(`[Eldoria-Button] >>> 手动切章成功: 第 ${nextChapter} 章`);
        } catch (err) {
            console.error('[Eldoria-Button] 手动切章失败:', err);
            notifyEldoria('error', '切章失败: ' + (err.message || err));
        }
    });
}


// --------------------------------------------------------------------
// 2. 会话生命周期守护 & 通用回退同步引擎
// --------------------------------------------------------------------
let isChatReady = false;
let lastProcessedFingerprint = '';
let lastDangerProcessedFingerprint = '';
let chatReadyTimer = null;

function simpleTextHash(str) {
    let hash = 2166136261;
    const s = String(str || '');
    for (let i = 0; i < s.length; i++) {
        hash ^= s.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(36);
}

function buildMessageFingerprint(msgIdx, msg) {
    if (!msg) return '';
    const text = String(msg.mes || '');
    return `${msgIdx}_${msg.swipe_id || 0}_${text.length}_${simpleTextHash(text)}`;
}

function scheduleMarkChatReady(delayMs = 350) {
    if (typeof setTimeout !== 'function') return;
    if (chatReadyTimer) {
        clearTimeout(chatReadyTimer);
        chatReadyTimer = null;
    }
    chatReadyTimer = setTimeout(() => {
        chatReadyTimer = null;
        markCurrentChatAsReady();
    }, delayMs);
}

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

async function syncStateToFloor(maxIdx, reason, silentIfUnchanged = true) {
    try {
        const context = getSTContext();
        if (!context || !Array.isArray(context.chat) || context.chat.length === 0) return;

        const currentVars = getEldoriaVars();
        const dangerSnap = findLatestDangerSnapshot(getDangerSnapshotsMap(context), maxIdx);
        const targetDangerHint = String(dangerSnap.forest_danger_hint || '');
        const dangerHintChanged = String(currentVars.forest_danger_hint || '') !== targetDangerHint;

        if (reason === 'regenerate' || reason === 'swipe' || reason === 'delete') {
            lastProcessedFingerprint = '';
            lastDangerProcessedFingerprint = '';
        }

        const derived = deriveStateFromHistory(context.chat, maxIdx);
        if (!derived) {
            if (dangerHintChanged) {
                await updateEldoriaVars({ forest_danger_hint: targetDangerHint });
            }
            return;
        }

        const targetVars = {
            ...derived.result.vars,
            next_chapter_anchor: formatNextChapterAnchor(derived.result.vars),
            nsfw_play_hint: rollNsfwPlayHint(derived.globalHistory, derived.result.vars.chapter),
            forest_danger_hint: targetDangerHint
        };
        const changed = !isSameEldoriaState(currentVars, targetVars);

        if (!changed && silentIfUnchanged && currentVars.nsfw_play_hint) {
            const silentPatch = {};
            // 重生成/划卡/切卡/删楼时即使章节未变，也静默按最新全历史重洗玩法参考
            if (reason === 'regenerate' || reason === 'swipe' || reason === 'swipe_switch' || reason === 'delete') {
                silentPatch.nsfw_play_hint = targetVars.nsfw_play_hint;
            }
            if (dangerHintChanged) {
                silentPatch.forest_danger_hint = targetDangerHint;
            }
            if (Object.keys(silentPatch).length > 0) {
                await updateEldoriaVars(silentPatch);
            }
            ensureScriptButtons();
            return;
        }

        await updateEldoriaVars(targetVars);
        ensureScriptButtons();

        const reasonMap = {
            regenerate: '重生成回退',
            swipe: '划卡重生成回退',
            swipe_switch: '切换回复同步',
            delete: '删楼回退'
        };
        const label = reasonMap[reason] || '状态回退';
        notifyEldoria(
            'info',
            `【${label}】已对齐至 #${derived.sourceMsgIdx} 楼节点<br/>` +
            `当前章节：第 ${targetVars.chapter} 章 ｜ 进度：${targetVars.step} / ${targetVars.max_step}`,
            'Eldoria 状态机'
        );
        console.log(`[Eldoria-Rollback] (${reason}) -> 锚定 #${derived.sourceMsgIdx} 楼:`, targetVars);
    } catch (e) {
        console.error(`[Eldoria-Rollback] (${reason}) 异常:`, e);
    }
}

async function markCurrentChatAsReady() {
    try {
        const context = getSTContext();
        const chat = (context && Array.isArray(context.chat)) ? context.chat : [];
        isChatReady = true;

        const vars = getEldoriaVars();
        const derived = deriveStateFromHistory(chat, chat.length - 1);

        const chap = derived ? derived.result.vars.chapter : (parseInt(vars.chapter, 10) || 1);
        const step = derived ? derived.result.vars.step : (parseInt(vars.step, 10) || 0);
        const maxStep = derived ? derived.result.vars.max_step : (parseInt(vars.max_step, 10) || 0);
        const isSandbox = derived ? toBool(derived.result.vars.is_sandbox_chapter) : toBool(vars.is_sandbox_chapter);
        const isFe = derived
            ? toBool(derived.result.vars.is_free_explore)
            : toBool(vars.is_free_explore);
        const isFa = derived ? toBool(derived.result.vars.is_fina_alone) : toBool(vars.is_fina_alone);
        const expectedAfterglow = computeIsAfterglow(isSandbox, step, maxStep);
        const expectedNextAnchor = formatNextChapterAnchor({
            chapter: chap,
            step: step,
            max_step: maxStep,
            is_sandbox_chapter: isSandbox,
            is_free_explore: isFe,
            in_afterglow: expectedAfterglow
        });
        const globalHistory = derived
            ? derived.globalHistory
            : deriveGlobalRecentFromHistory(chat, chat.length - 1, chap);
        const expectedLedger = formatIntimacyLedger(chap);

        const dangerSnap = findLatestDangerSnapshot(getDangerSnapshotsMap(context), chat.length - 1);
        const expectedDangerHint = String(dangerSnap.forest_danger_hint || '');

        if (chat.length > 0) {
            const lastIdx = chat.length - 1;
            const lastMsg = chat[lastIdx];
            if (lastMsg && !lastMsg.is_user) {
                const fp = buildMessageFingerprint(lastIdx, lastMsg);
                lastDangerProcessedFingerprint = fp;
                lastProcessedFingerprint = extractMVUFromMessage(lastMsg) ? fp : '';
            } else {
                lastProcessedFingerprint = '';
                lastDangerProcessedFingerprint = '';
            }
        } else {
            lastProcessedFingerprint = '';
            lastDangerProcessedFingerprint = '';
        }

        ensureScriptButtons();

        const targetState = {
            chapter: chap,
            step: step,
            max_step: maxStep,
            is_sandbox_chapter: isSandbox,
            is_free_explore: isFe,
            is_fina_alone: isFa,
            in_afterglow: expectedAfterglow,
            next_chapter_anchor: expectedNextAnchor,
            intimacy_ledger: expectedLedger
        };

        if (
            !isSameEldoriaState(vars, targetState) ||
            !vars.free_explore_status ||
            !vars.fina_alone_status ||
            vars.eldoria_explore_mode !== undefined ||
            !vars.nsfw_play_hint ||
            vars.intimacy_global_recent !== undefined ||
            vars.forest_danger_hint === undefined ||
            String(vars.forest_danger_hint || '') !== expectedDangerHint
        ) {
            await updateEldoriaVars({
                ...targetState,
                nsfw_play_hint: vars.nsfw_play_hint || rollNsfwPlayHint(globalHistory, chap),
                forest_danger_hint: expectedDangerHint
            });
        }
    } catch (e) {
        console.warn('[Eldoria-Lifecycle] markCurrentChatAsReady 异常:', e);
    }
}

bindSTEvent('CHAT_COMPLETED', 'chat_completed', () => {
    scheduleMarkChatReady(300);
});
bindSTEvent('CHAT_LOADED', 'chat_loaded', () => {
    scheduleMarkChatReady(300);
});
bindSTEvent('CHAT_CHANGED', 'chat_id_changed', () => {
    isChatReady = false;
    lastProcessedFingerprint = '';
    lastDangerProcessedFingerprint = '';
    scheduleMarkChatReady(400);
    setTimeout(() => ensureScriptButtons(), 500);
});

if (typeof window !== 'undefined' && typeof setTimeout === 'function') {
    scheduleMarkChatReady(1200);
}


// --------------------------------------------------------------------
// 3. 重生成 / 划卡 / 删楼 自动回退守卫（同步前置恢复 forest_danger_hint，防止重生成/空回吞掉危机）
// --------------------------------------------------------------------
function isInvalidOrTruncatedAssistantReply(msg) {
    if (!msg || msg.is_user) return true;
    const raw = String(msg.mes || '').trim();
    if (!raw || raw === '...' || raw.length < 50) return true;
    // 无有效 mvu 且缺少正文闭合标签，视为截断或未完成输出，绝不推进危险状态机
    const hasMvu = !!extractMVUFromMessage(msg);
    if (!hasMvu) {
        const hasClosingTag = /<\/(?:story_scene|overall|wlog|StatusBlock)>/i.test(raw);
        if (!hasClosingTag || raw.length < 1500) return true;
    }
    return false;
}

function syncDangerHintImmediately(context, rollbackUpTo) {
    try {
        if (!context || !context.chatMetadata) return '';
        pruneDangerSnapshotsAbove(context, rollbackUpTo);
        const snap = findLatestDangerSnapshot(getDangerSnapshotsMap(context), rollbackUpTo);
        const hint = String(snap.forest_danger_hint || '');
        if (!context.chatMetadata.variables || typeof context.chatMetadata.variables !== 'object') {
            context.chatMetadata.variables = {};
        }
        context.chatMetadata.variables.forest_danger_hint = hint;
        return hint;
    } catch (e) {
        console.warn('[Eldoria-Danger] syncDangerHintImmediately 异常:', e);
        return '';
    }
}

function resolveRollbackUpToForGeneration(chat, type) {
    if (!Array.isArray(chat) || chat.length === 0) return -1;
    const lastIdx = chat.length - 1;
    const lastMsg = chat[lastIdx];
    if (type === 'regenerate' || type === 'swipe') {
        return (lastMsg && !lastMsg.is_user) ? (lastIdx - 1) : lastIdx;
    }
    // normal 生成前若末尾残留的是空回/截断 AI 占位楼层，也回退到其前一层
    if (lastMsg && !lastMsg.is_user && isInvalidOrTruncatedAssistantReply(lastMsg)) {
        return lastIdx - 1;
    }
    return lastIdx;
}

async function handlePreGenerationRollback(type, dryRun) {
    if (dryRun) return;
    const context = getSTContext();
    if (!context || !Array.isArray(context.chat) || context.chat.length === 0) return;

    const isRegenOrSwipe = (type === 'regenerate' || type === 'swipe');
    const rollbackUpTo = resolveRollbackUpToForGeneration(context.chat, type);

    // 关键：在任何 await 之前完全同步地清理被重生成楼层的旧快照并回写 forest_danger_hint，
    // 保证 SillyTavern 紧接着组装宏变量 {{getvar::forest_danger_hint}} 时 100% 拿到回退后的危机提示
    const restoredHint = syncDangerHintImmediately(context, rollbackUpTo);
    if (isRegenOrSwipe) {
        lastProcessedFingerprint = '';
        lastDangerProcessedFingerprint = '';
        await syncStateToFloor(rollbackUpTo, type, true);
    } else if (restoredHint !== String((getEldoriaVars() || {}).forest_danger_hint || '')) {
        await updateEldoriaVars({ forest_danger_hint: restoredHint });
    }
}

bindSTEvent('GENERATION_AFTER_COMMANDS', 'generation_after_commands', async (type, _options, dryRun) => {
    await handlePreGenerationRollback(type, dryRun);
});

bindSTEvent('GENERATION_STARTED', 'generation_started', async (type, _options, dryRun) => {
    await handlePreGenerationRollback(type, dryRun);
});

bindSTEvent('MESSAGE_DELETED', 'message_deleted', async () => {
    if (!isChatReady) {
        isChatReady = true;
    }
    const context = getSTContext();
    if (!context || !Array.isArray(context.chat) || context.chat.length === 0) return;
    const lastIdx = context.chat.length - 1;
    syncDangerHintImmediately(context, lastIdx);
    await syncStateToFloor(lastIdx, 'delete', true);
});

bindSTEvent('MESSAGE_SWIPED', 'message_swiped', async (mesId) => {
    if (!isChatReady) {
        isChatReady = true;
    }
    const context = getSTContext();
    if (!context || !Array.isArray(context.chat) || context.chat.length === 0) return;
    const lastIdx = context.chat.length - 1;
    const parsedMesId = (typeof mesId === 'number') ? mesId : (typeof mesId === 'string' && /^\d+$/.test(mesId) ? parseInt(mesId, 10) : lastIdx);
    if (parsedMesId !== lastIdx) return;

    const lastMsg = context.chat[lastIdx];
    if (lastMsg && !lastMsg.is_user && !isInvalidOrTruncatedAssistantReply(lastMsg)) {
        const fp = buildMessageFingerprint(lastIdx, lastMsg);
        lastDangerProcessedFingerprint = fp;
        lastProcessedFingerprint = extractMVUFromMessage(lastMsg) ? fp : '';
    } else {
        lastProcessedFingerprint = '';
        lastDangerProcessedFingerprint = '';
        syncDangerHintImmediately(context, lastIdx - 1);
    }
    await syncStateToFloor(lastIdx, 'swipe_switch', true);
});


// --------------------------------------------------------------------
// 4. 消息生成监听（CHARACTER_MESSAGE_RENDERED + MESSAGE_RECEIVED/GENERATION_ENDED/MESSAGE_EDITED 兜底）
// --------------------------------------------------------------------
async function onEldoriaMessageRendered(messageId, forceReady = false, reuseExistingDanger = false) {
    let prevFingerprint = lastProcessedFingerprint;
    try {
        if (forceReady) {
            if (chatReadyTimer) {
                clearTimeout(chatReadyTimer);
                chatReadyTimer = null;
            }
            isChatReady = true;
        } else if (!isChatReady) {
            return;
        }

        const context = getSTContext();
        if (!context || !context.chat || context.chat.length === 0) return;

        const chat = context.chat;
        const parsedId = (typeof messageId === 'number')
            ? messageId
            : (typeof messageId === 'string' && /^\d+$/.test(messageId) ? parseInt(messageId, 10) : -1);
        const msgIdx = (parsedId >= 0 && parsedId < chat.length)
            ? parsedId
            : (chat.length - 1);
        if (msgIdx !== chat.length - 1) {
            return;
        }

        const lastMsg = chat[msgIdx];
        if (!lastMsg || lastMsg.is_user) return;

        // 空回、占位符("...")或明显截断未闭合的输出，严禁推进危机池或清空上一楼的 forest_danger_hint
        if (isInvalidOrTruncatedAssistantReply(lastMsg)) {
            console.warn(`[Eldoria-Danger] 第 ${msgIdx} 楼为空回或截断回复(len=${String(lastMsg.mes || '').trim().length})，保持上一有效楼层危机状态不消耗`);
            const restoredHint = syncDangerHintImmediately(context, msgIdx - 1);
            if (String((getEldoriaVars() || {}).forest_danger_hint || '') !== restoredHint) {
                await updateEldoriaVars({ forest_danger_hint: restoredHint });
            }
            return;
        }

        const currentFingerprint = buildMessageFingerprint(msgIdx, lastMsg);
        if (currentFingerprint === lastProcessedFingerprint) {
            return;
        }

        const vars = getEldoriaVars();
        const prevDerived = deriveStateFromHistory(chat, msgIdx - 1);
        const baseVars = prevDerived ? prevDerived.result.vars : vars;

        const aiData = extractMVUFromMessage(lastMsg);
        if (!aiData) {
            console.warn('[Eldoria-MVU] 本楼未检测到有效 json:mvu 块，状态保持不变');
            // 仅对正文完整闭合但偶发漏写 json:mvu 的有效楼层幂等推进一次静默危险状态机
            if (currentFingerprint !== lastDangerProcessedFingerprint) {
                const snapshots = getDangerSnapshotsMap(context);
                const existingFloorSnap = (snapshots && snapshots[String(msgIdx)]) ? cloneDangerSnapshot(snapshots[String(msgIdx)]) : null;
                const nextSnap = existingFloorSnap || stepForestDangerState(
                    findLatestDangerSnapshot(snapshots, msgIdx - 1),
                    {
                        chapter: parseInt(baseVars.chapter, 10) || 1,
                        inAfterglow: toBool(baseVars.in_afterglow)
                    }
                );
                saveDangerSnapshot(context, msgIdx, nextSnap);
                lastDangerProcessedFingerprint = currentFingerprint;
                await updateEldoriaVars({ forest_danger_hint: nextSnap.forest_danger_hint });
            }
            return;
        }

        prevFingerprint = lastProcessedFingerprint;
        lastProcessedFingerprint = currentFingerprint;

        const outcome = computePostFloorState(aiData, {
            fallbackChapter: parseInt(baseVars.chapter, 10) || 1,
            fallbackStep: parseInt(baseVars.step, 10) || 0,
            fallbackFinaAlone: toBool(baseVars.is_fina_alone)
        });

        const snapshots = getDangerSnapshotsMap(context);
        let dangerSnap;
        if ((reuseExistingDanger || currentFingerprint === lastDangerProcessedFingerprint) && snapshots && snapshots[String(msgIdx)]) {
            dangerSnap = cloneDangerSnapshot(snapshots[String(msgIdx)]);
            lastDangerProcessedFingerprint = currentFingerprint;
        } else {
            const prevDangerSnap = findLatestDangerSnapshot(snapshots, msgIdx - 1);
            dangerSnap = stepForestDangerState(prevDangerSnap, {
                chapter: outcome.vars.chapter,
                inAfterglow: outcome.vars.in_afterglow
            });
            saveDangerSnapshot(context, msgIdx, dangerSnap);
            lastDangerProcessedFingerprint = currentFingerprint;
        }

        const globalHistory = deriveGlobalRecentFromHistory(chat, msgIdx, outcome.vars.chapter);
        outcome.vars.next_chapter_anchor = formatNextChapterAnchor(outcome.vars);
        outcome.vars.intimacy_ledger = formatIntimacyLedger(outcome.vars.chapter);
        outcome.vars.nsfw_play_hint = rollNsfwPlayHint(globalHistory, outcome.vars.chapter);
        outcome.vars.forest_danger_hint = dangerSnap.forest_danger_hint;

        await updateEldoriaVars(outcome.vars);
        ensureScriptButtons();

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
            console.log(`[Eldoria-MVU] 状态同步: 第${outcome.vars.chapter}章 | 进度:${outcome.vars.step}/${outcome.vars.max_step} | 探索:${outcome.vars.is_free_explore}`);
        }
    } catch (err) {
        lastProcessedFingerprint = prevFingerprint;
        console.error('[Eldoria-MVU] 运行出错:', err);
    }
}

bindSTEvent('CHARACTER_MESSAGE_RENDERED', 'character_message_rendered', (messageId) => {
    onEldoriaMessageRendered(messageId, false);
});
bindSTEvent('MESSAGE_RECEIVED', 'message_received', (messageId) => {
    onEldoriaMessageRendered(messageId, true);
});
bindSTEvent('GENERATION_ENDED', 'generation_ended', () => {
    setTimeout(() => onEldoriaMessageRendered(undefined, true), 120);
});
bindSTEvent('MESSAGE_EDITED', 'message_edited', (messageId) => {
    const context = getSTContext();
    if (!context || !Array.isArray(context.chat) || context.chat.length === 0) return;
    const lastIdx = context.chat.length - 1;
    const parsedId = (typeof messageId === 'number')
        ? messageId
        : (typeof messageId === 'string' && /^\d+$/.test(messageId) ? parseInt(messageId, 10) : lastIdx);
    if (parsedId !== lastIdx) return;
    lastProcessedFingerprint = '';
    onEldoriaMessageRendered(lastIdx, true, true);
});

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ELDORIA_NSFW_POOL,
        ELDORIA_DANGER_POOL,
        ELDORIA_PARTNER_ORDER,
        safeParseMVU,
        extractMVUFromMessage,
        formatNextChapterAnchor,
        buildMessageFingerprint,
        cleanIntimacyAct,
        normalizeIntimacyActs,
        classifyIntimacyAct,
        buildDynamicPoolProfile,
        pickWeightedDistinct,
        deriveGlobalRecentFromHistory,
        formatIntimacyLedger,
        rollNsfwPlayHint,
        createEmptyDangerSnapshot,
        cloneDangerSnapshot,
        computeQuadraticDangerProb,
        enumerateNoAdjacentPerms,
        buildMinorCategoryQueue,
        buildMajorGroupQueue,
        drawWithoutReplacement,
        stepForestDangerState,
        findLatestDangerSnapshot,
        saveDangerSnapshot,
        pruneDangerSnapshotsAbove,
        isInvalidOrTruncatedAssistantReply,
        syncDangerHintImmediately,
        resolveRollbackUpToForGeneration,
        parseFloorInput,
        buildFloorPreviewText,
        collectChapterFloorAnchors,
        computePostFloorState,
        deriveStateFromHistory
    };
}
