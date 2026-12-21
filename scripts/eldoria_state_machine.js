// ====================================================================
// Eldoria 状态机引擎 v1.7.1 (精简版)
// (自动余韵推导 + 下一章剧本始终预载 + 三态自由探索阀门 + 重生成精准回退
//  + 菲娜允许/不允许插入机械锁 + 全员NSFW全局近期8次冷却 + 真随机玩法洗牌袋
//  + 切聊天自愈就绪 + MESSAGE_RECEIVED/GENERATION_ENDED/MESSAGE_EDITED 兜底同步)
// ====================================================================

// <<<ELDORIA_NSFW_POOL_START>>>
const ELDORIA_NSFW_POOL = {
  "version": "5.3.0",
  "description": "Eldoria 真随机情趣玩法洗牌池 v5.3（新增背面火车便当三池联动与羞耻展示、正面/骑乘踩脸踩胸足控本番、脚踝交叉/二郎腿/侧卧托腮足交、侧卧剪刀位、后穴扩张、十字仰卧左右开弓/双穴/三穴/群交剪影等高阶群交体位，全局近期8次冷却）",
  "shuffle_rules": {
    "global_recent_max": 8,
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
      "name": "男方单膝跪地正面クンニ",
      "category": "reverse_finger",
      "unlocked_only": false,
      "scene_fit": [
        "室内",
        "窄空间",
        "靠墙",
        "床榻",
        "箱旁"
      ],
      "desc": "男方撩起裙摆褪下内裤、单膝跪在腿间，用舌尖挑开花唇绕着阴蒂吸吮クンニ",
      "weight": 0.8
    },
    {
      "id": "t2_reverse_table_sit",
      "name": "抱坐桌面/高台正面クンニ",
      "category": "reverse_finger",
      "unlocked_only": false,
      "scene_fit": [
        "书房",
        "工坊",
        "工作台",
        "木箱",
        "室内"
      ],
      "desc": "把女方抱坐上书桌、工作台或木箱边缘，双腿架在男方肩头被仰头细致クンニ",
      "weight": 0.8
    },
    {
      "id": "t2_reverse_rear_bend",
      "name": "俯身桌沿/床沿从后クンニ与指交",
      "category": "reverse_finger",
      "unlocked_only": false,
      "scene_fit": [
        "床沿",
        "工作台",
        "木箱",
        "窄空间"
      ],
      "desc": "女方微倾俯身扶住桌沿或床沿，男方从后方分开臀瓣温柔クンニ并探指抠挖",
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
      "name": "女方侧卧弓腰クンニ",
      "category": "reverse_finger",
      "unlocked_only": false,
      "scene_fit": [
        "床榻",
        "软垫",
        "沙发"
      ],
      "desc": "女方侧卧在床榻上微微弓腰、双膝轻夹男方头部，承受男方从腿间细细クンニ",
      "weight": 0.7
    },
    {
      "id": "t2_reverse_facesit_pussy",
      "name": "女方跨坐男方脸上クンニ",
      "category": "reverse_finger",
      "unlocked_only": true,
      "scene_fit": [
        "床榻",
        "软垫",
        "沙发"
      ],
      "desc": "男方仰躺，女方撑住床头或墙面跨坐其脸上，由男方捧住大腿仰头细致クンニ",
      "weight": 0.5
    },
    {
      "id": "t2_reverse_tongue_finger",
      "name": "クンニ与指交双重伺候",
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
      "name": "剪影クンニ",
      "category": "silhouette_nonpen",
      "unlocked_only": false,
      "scene_fit": [
        "逆光盲区",
        "室内"
      ],
      "desc": "剪影里清晰可见男方低头埋首在女方腿间クンニ，女方微仰后倾的摇曳轮廓",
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
      "name": "前方口交 + 后/下クンニ指交",
      "category": "nonpen_combo",
      "require_penetrated": false,
      "desc": "嘴里正含着一人吞吐，身后或腿间同时由另一人拨开内裤细细クンニ指交"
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
      "name": "双人上下同时爱抚（上吻乳+下クンニ指交）",
      "category": "nonpen_combo",
      "require_penetrated": false,
      "desc": "一人在上方深吻吮乳，另一人在下方クンニ与指交，双线齐攻"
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
      "name": "背后托抱结合 + 前方另一人クンニ或吮乳",
      "category": "back_sandwich",
      "require_penetrated": true,
      "desc": "一人从后托抱结合，另一人在前方蹲跪轻吻胸乳或クンニ"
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
      "name": "后方入菊穴 + 前方クンニ",
      "category": "back_sandwich",
      "require_penetrated": true,
      "desc": "一人从后方进入后穴抽送，另一人蹲跪在女方身前仰头细致クンニ"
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
      "name": "二女一男：一女跨坐脸上クンニ + 另一女下方骑乘或口交",
      "category": "ffm_combo",
      "require_penetrated": true,
      "weight": 0.7,
      "desc": "男方仰躺，一女跨坐其脸上承受仰头クンニ，另一女同时在男方胯间跨坐骑乘或俯身口交"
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
// A. 菲娜允许/不允许插入机械锁、全局近期4次队列与 3x3 真随机玩法洗牌引擎
// --------------------------------------------------------------------
const INTIMACY_ACT_MAX_LEN = 8;

function compactIntimacyAct(raw) {
    let s = String(raw || '').trim();
    if (!s) return '';

    // 统一“女方被口 / 舔穴 / 舔阴”等表述为日语标准词 クンニ
    s = s
        .replace(/女方被口交|女方被口|女被男舔穴|女被男舔|被男方舔穴|被舔穴|被舔阴|跪舔前穴阴蒂|跪舔阴蒂|跪舔花唇|舔穴|舔阴/g, 'クンニ')
        .replace(/[（(][^（）()]*[）)]/g, '')
        .replace(/[\[\]【】「」『』“”"'‘’《》]/g, '')
        .replace(/^[：:\s]+/, '')
        .replace(/^(?:在|于)/, '')
        .replace(/(?:直到|直至|并高潮|至高潮|到高潮|并潮吹|至潮吹|到潮吹).*$/g, '')
        .replace(/(?:进行|一边|反复|细致|温柔|轻柔|慢慢)/g, '')
        .replace(/\s+/g, '')
        .replace(/[，,。；;、!！?？~～…·.]+$/g, '');
    if (!s) return '';

    let chars = Array.from(s);
    if (chars.length > INTIMACY_ACT_MAX_LEN) {
        const parts = s.split(/[，,。；;+、与和及并\/／—\-]+/).filter(Boolean);
        if (parts.length > 1) {
            const best = parts.find(p => p.includes('クンニ') && Array.from(p).length <= INTIMACY_ACT_MAX_LEN)
                || parts.find(p => p.includes('クンニ'))
                || parts.find(p => Array.from(p).length >= 2 && Array.from(p).length <= INTIMACY_ACT_MAX_LEN)
                || parts[0];
            s = best;
            chars = Array.from(s);
        }
        if (chars.length > INTIMACY_ACT_MAX_LEN) {
            const kIdx = s.indexOf('クンニ');
            if (kIdx !== -1 && kIdx + 3 > INTIMACY_ACT_MAX_LEN) {
                const preChars = Array.from(s.slice(0, kIdx));
                const take = Math.max(0, INTIMACY_ACT_MAX_LEN - 3);
                s = preChars.slice(Math.max(0, preChars.length - take)).join('') + 'クンニ';
            } else {
                s = chars.slice(0, INTIMACY_ACT_MAX_LEN).join('');
            }
        }
    }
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
        const compacted = compactIntimacyAct(raw);
        if (compacted) out.push(compacted);
    }
    return out;
}

function pushFifoUnique(arr, val, maxLen = 8) {
    const clean = compactIntimacyAct(val);
    if (!clean) return arr;
    const existIdx = arr.indexOf(clean);
    if (existIdx !== -1) {
        arr.splice(existIdx, 1);
    }
    arr.push(clean);
    while (arr.length > maxLen) {
        arr.shift();
    }
    return arr;
}

/**
 * 幂等重放 chat[0..maxIdx] 历史楼层中的 intimacy_events，推导全员全局最近 8 次玩法队列
 * 划卡 / 重生成 / 删楼 时自动精准回退，绝不留脏记录
 */
function deriveGlobalRecentFromHistory(chat, maxIdx, currentChapter) {
    const chap = parseInt(currentChapter, 10) || 1;
    const maxLen = (ELDORIA_NSFW_POOL.shuffle_rules && ELDORIA_NSFW_POOL.shuffle_rules.global_recent_max) || 8;
    const globalRecent = (chap >= 300) ? ELDORIA_LEGACY_GLOBAL_RECENT.slice(-maxLen) : [];

    if (Array.isArray(chat) && chat.length > 0 && maxIdx >= 0) {
        const end = Math.min(maxIdx, chat.length - 1);
        for (let i = 0; i <= end; i++) {
            const msg = chat[i];
            if (!msg || msg.is_user || !msg.mes || msg.mes.indexOf('intimacy_events') === -1) continue;
            const parsed = extractMVUFromMessage(msg);
            if (!parsed || !Array.isArray(parsed.intimacy_events) || parsed.intimacy_events.length === 0) continue;
            const acts = normalizeIntimacyActs(parsed.intimacy_events);
            for (const act of acts) {
                pushFifoUnique(globalRecent, act, maxLen);
            }
        }
    }

    return globalRecent;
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
    const norm = String(itemName).trim();
    for (const c of cooldownList) {
        const cs = String(c || '').trim();
        if (!cs) continue;
        if (norm === cs || norm.includes(cs) || cs.includes(norm)) return true;
    }
    return false;
}

/**
 * 加权不放回随机抽取（优先不同大类，自动跳过近期冷却项）
 */
function pickWeightedDistinct(items, count, cooldownNames = [], usedNamesSet = new Set(), boostFn = null) {
    if (!Array.isArray(items) || items.length === 0 || count <= 0) return [];
    const available = items.filter(it => it && it.name && !usedNamesSet.has(it.name));
    let candidates = available.filter(it => !isNameInCooldown(it.name, cooldownNames));
    if (candidates.length < count) {
        candidates = available.slice();
    }

    const picked = [];
    const usedCats = new Set();

    for (let k = 0; k < count && candidates.length > 0; k++) {
        let pool = candidates.filter(it => !it.category || !usedCats.has(it.category));
        if (pool.length === 0) pool = candidates;

        let totalW = 0;
        const weights = pool.map(it => {
            let w = (typeof it.weight === 'number' && it.weight > 0) ? it.weight : 1.0;
            if (typeof boostFn === 'function') w *= boostFn(it);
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
 * 每回合真随机洗牌抽取：非插入 3 个 + 插入 5 个（4体位 + 1高阶改玩非插入）+ 如果有多人 3 个
 */
function rollNsfwPlayHint(globalRecent, currentChapter) {
    const chap = parseInt(currentChapter, 10) || 1;
    const rules = ELDORIA_NSFW_POOL.shuffle_rules || {};
    const nonPenCount = parseInt(rules.non_penetrative_candidates, 10) || 3;
    const penPosCount = parseInt(rules.penetrative_position_candidates, 10) || 4;
    const penDetourCount = parseInt(rules.penetrative_detour_candidates, 10) || 1;
    const multiCount = parseInt(rules.multi_candidates, 10) || 3;

    const tier2 = Array.isArray(ELDORIA_NSFW_POOL.tier2_non_penetrative) ? ELDORIA_NSFW_POOL.tier2_non_penetrative : [];
    const tier3 = Array.isArray(ELDORIA_NSFW_POOL.tier3_penetrative) ? ELDORIA_NSFW_POOL.tier3_penetrative : [];
    const multi = Array.isArray(ELDORIA_NSFW_POOL.multi_overlay) ? ELDORIA_NSFW_POOL.multi_overlay : [];
    const cooldown = Array.isArray(globalRecent) ? globalRecent : [];
    const usedNames = new Set();

    // 1. 非插入（3个）：从未允许插入前的收敛池 (unlocked_only !== true) 中抽 3 个不同大类
    const restrainedPool = tier2.filter(it => !it.unlocked_only);
    const nonPenPicks = pickWeightedDistinct(restrainedPool, nonPenCount, cooldown, usedNames);

    // 2. 插入（5个）：4 个插入体位 + 1 个更放开的高阶改玩非插入（大幅加权 unlocked_only === true）
    const penPositions = pickWeightedDistinct(tier3, penPosCount, cooldown, usedNames);
    const unlockedDetour = pickWeightedDistinct(
        tier2,
        penDetourCount,
        cooldown,
        usedNames,
        (it) => (it.unlocked_only ? 1.8 : 1.0)
    );
    const penDisplay = penPositions.map(it => `[${it.name}]`);
    for (const det of unlockedDetour) {
        penDisplay.push(`[改玩非插入：${det.name}]`);
    }

    // 3. 如果有多人（3个）：若尚无任何允许插入对象（<284章）则只抽非插入多人，否则全量24种抽3个
    const anyAllowed = chap >= 284;
    const multiPool = anyAllowed ? multi : multi.filter(it => !it.require_penetrated);
    const multiPicks = pickWeightedDistinct(multiPool, multiCount, cooldown, usedNames);

    const recentText = (Array.isArray(cooldown) && cooldown.length > 0)
        ? cooldown.join('、')
        : '无';

    const lines = [
        '【随机玩法备用池】（当剧情需要NSFW时可选，不需要则忽略）',
        `- 近期玩过（本次不考虑）：${recentText}`,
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
 * 纯函数：下一章剧本始终预载引信（取消两章解锁环节，始终传入第 chap+1 章）
 */
function formatNextChapterAnchor(vars) {
    const chap = parseInt(vars && vars.chapter, 10);
    if (!isNaN(chap) && chap > 0) {
        return `第${chap + 1}章`;
    }
    return '第2章';
}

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

function resolveEffectiveFreeExplore(exploreMode, aiFreeExplore) {
    const m = normalizeExploreMode(exploreMode);
    if (m === 'lock_free') return true;
    if (m === 'lock_main') return false;
    return !!aiFreeExplore;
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

    const mode = normalizeExploreMode(opts.exploreMode);
    const isSandbox = toBool(aiData.is_sandbox_chapter);
    const requestNext = toBool(aiData.request_next_chapter);
    const aiFreeExplore = toBool(aiData.is_free_explore);
    const effectiveFreeExplore = resolveEffectiveFreeExplore(mode, aiFreeExplore);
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
            const globalRecent = deriveGlobalRecentFromHistory(chat, i, result.vars.chapter);
            result.vars.intimacy_global_recent = globalRecent;
            result.vars.intimacy_ledger = formatIntimacyLedger(result.vars.chapter, globalRecent);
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
        normalizeExploreMode(a.eldoria_explore_mode) === normalizeExploreMode(b.eldoria_explore_mode) &&
        String(a.next_chapter_anchor || '') === String(b.next_chapter_anchor || '') &&
        String(a.intimacy_ledger || '') === String(b.intimacy_ledger || '') &&
        JSON.stringify(a.intimacy_global_recent || []) === JSON.stringify(b.intimacy_global_recent || [])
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

        const effChapter = parseInt(merged.chapter, 10) || 1;
        const effGlobalRecent = Array.isArray(payload.intimacy_global_recent)
            ? payload.intimacy_global_recent
            : (Array.isArray(current.intimacy_global_recent)
                ? current.intimacy_global_recent
                : deriveGlobalRecentFromHistory([], -1, effChapter));
        if (payload.intimacy_global_recent === undefined && !Array.isArray(current.intimacy_global_recent)) {
            payload.intimacy_global_recent = effGlobalRecent;
        }
        if (payload.intimacy_ledger === undefined) {
            payload.intimacy_ledger = formatIntimacyLedger(effChapter, effGlobalRecent);
        }
        if (payload.nsfw_play_hint === undefined && !current.nsfw_play_hint) {
            payload.nsfw_play_hint = rollNsfwPlayHint(effGlobalRecent, effChapter);
        }

        const optChat = { type: 'chat' };
        let updated = false;

        const context = getSTContext();
        try {
            if (context && context.chatMetadata) {
                context.chatMetadata.variables = { ...(context.chatMetadata.variables || {}), ...payload };
                updated = true;
            }
        } catch (e) {
            console.warn('[Eldoria] 同步写入内存 chatMetadata 异常:', e);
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
                context.chatMetadata.variables = { ...(context.chatMetadata.variables || {}), ...payload };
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
// 1. 三态开关按钮实时渲染器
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
    for (const btnName of EXPLORE_BTN_ALL_NAMES) {
        eventOn(getButtonEvent(btnName), handleExploreModeToggle);
    }

    eventOn(getButtonEvent('状态查询'), async () => {
        try {
            const vars = getEldoriaVars();
            const c = parseInt(vars.chapter || 1, 10);
            const s = vars.step || 0;
            const ms = vars.max_step || 0;
            const mode = normalizeExploreMode(vars.eldoria_explore_mode);
            const isFree = toBool(vars.is_free_explore);
            const meta = getModeDisplayMeta(mode, isFree);
            const sb = toBool(vars.is_sandbox_chapter) ? '🗺️ 固有沙盒漫游' : '常规章节';
            const nextAnchor = formatNextChapterAnchor({ chapter: c });
            const ledgerHtml = String(vars.intimacy_ledger || formatIntimacyLedger(c, vars.intimacy_global_recent)).replace(/\n/g, '<br/>');
            const hintHtml = String(vars.nsfw_play_hint || rollNsfwPlayHint(vars.intimacy_global_recent, c)).replace(/\n/g, '<br/>');

            notifyEldoria(
                'info',
                `【当前章节】：第 ${c} 章 ｜ 进度：${s} / ${ms} 条<br/>` +
                `【探索阀门】：${meta.statusText} ｜ ${sb} ｜ 下一章：${nextAnchor}<br/>` +
                `<hr style="margin:6px 0;opacity:0.35;"/>` +
                `${ledgerHtml}<br/>` +
                `<hr style="margin:6px 0;opacity:0.35;"/>` +
                `${hintHtml}`,
                'Eldoria 实时状态卡'
            );
            updateExploreButtonUI(mode, isFree);
        } catch (err) {
            console.error('[Eldoria-Button] 状态查询失败:', err);
        }
    });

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

                const globalRecent = deriveGlobalRecentFromHistory([], -1, chapterNum);
                const fallbackVars = {
                    chapter: chapterNum,
                    step: 0,
                    max_step: 0,
                    is_sandbox_chapter: false,
                    is_free_explore: currentMode === 'lock_free',
                    is_fina_alone: false,
                    in_afterglow: false,
                    eldoria_explore_mode: currentMode,
                    intimacy_global_recent: globalRecent,
                    intimacy_ledger: formatIntimacyLedger(chapterNum, globalRecent),
                    nsfw_play_hint: rollNsfwPlayHint(globalRecent, chapterNum)
                };

                await updateEldoriaVars(fallbackVars);
                updateExploreButtonUI(currentMode, fallbackVars.is_free_explore);
                notifyEldoria('success', `未能检测到历史状态，已手动初始化至第 ${chapterNum} 章！<br/>许可表与随机玩法已同步刷新。`, 'Eldoria 状态机');
                return;
            }

            const newVars = {
                ...derived.result.vars,
                nsfw_play_hint: rollNsfwPlayHint(derived.result.vars.intimacy_global_recent, derived.result.vars.chapter)
            };
            await updateEldoriaVars(newVars);
            updateExploreButtonUI(newVars.eldoria_explore_mode, newVars.is_free_explore);
            const meta = getModeDisplayMeta(newVars.eldoria_explore_mode, newVars.is_free_explore);

            notifyEldoria(
                'success',
                `成功从第 ${derived.sourceMsgIdx + 1} 楼恢复变量与近期玩法！<br/>` +
                `【当前章节】：第 ${newVars.chapter} 章 ｜ 进度：${newVars.step} / ${newVars.max_step} 条<br/>` +
                `【探索阀门】：${meta.statusText}`,
                'Eldoria 状态机'
            );
            console.log(`[Eldoria-Button] >>> 成功从第 ${derived.sourceMsgIdx + 1} 楼加载变量:`, newVars);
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
            const currentMode = normalizeExploreMode(vars.eldoria_explore_mode);
            const nextIsFree = currentMode === 'lock_free';
            const context = getSTContext();
            const chat = (context && Array.isArray(context.chat)) ? context.chat : [];
            const globalRecent = deriveGlobalRecentFromHistory(chat, chat.length - 1, nextChapter);

            await updateEldoriaVars({
                chapter: nextChapter,
                step: 0,
                max_step: 0,
                is_sandbox_chapter: false,
                is_free_explore: nextIsFree,
                is_fina_alone: false,
                in_afterglow: false,
                eldoria_explore_mode: currentMode,
                intimacy_global_recent: globalRecent,
                intimacy_ledger: formatIntimacyLedger(nextChapter, globalRecent),
                nsfw_play_hint: rollNsfwPlayHint(globalRecent, nextChapter)
            });

            updateExploreButtonUI(currentMode, nextIsFree);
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
        const currentMode = normalizeExploreMode(currentVars.eldoria_explore_mode);
        const derived = deriveStateFromHistory(context.chat, maxIdx, currentMode);
        if (!derived) return;

        const targetVars = {
            ...derived.result.vars,
            next_chapter_anchor: formatNextChapterAnchor(derived.result.vars),
            nsfw_play_hint: rollNsfwPlayHint(derived.result.vars.intimacy_global_recent, derived.result.vars.chapter)
        };
        const changed = !isSameEldoriaState(currentVars, targetVars);

        if (reason === 'regenerate' || reason === 'swipe' || reason === 'delete') {
            lastProcessedFingerprint = '';
        }

        if (!changed && silentIfUnchanged && currentVars.nsfw_play_hint) {
            // 重生成/划卡时即使章节与账本未变，也静默重洗一次玩法参考，避免划卡看到完全相同的候选
            if (reason === 'regenerate' || reason === 'swipe') {
                await updateEldoriaVars({ nsfw_play_hint: targetVars.nsfw_play_hint });
            }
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

async function markCurrentChatAsReady() {
    try {
        const context = getSTContext();
        const chat = (context && Array.isArray(context.chat)) ? context.chat : [];
        isChatReady = true;

        const vars = getEldoriaVars();
        const mode = normalizeExploreMode(vars.eldoria_explore_mode);
        const derived = deriveStateFromHistory(chat, chat.length - 1, mode);

        const chap = derived ? derived.result.vars.chapter : (parseInt(vars.chapter, 10) || 1);
        const step = derived ? derived.result.vars.step : (parseInt(vars.step, 10) || 0);
        const maxStep = derived ? derived.result.vars.max_step : (parseInt(vars.max_step, 10) || 0);
        const isSandbox = derived ? toBool(derived.result.vars.is_sandbox_chapter) : toBool(vars.is_sandbox_chapter);
        const isFe = derived
            ? toBool(derived.result.vars.is_free_explore)
            : resolveEffectiveFreeExplore(mode, toBool(vars.is_free_explore));
        const isFa = derived ? toBool(derived.result.vars.is_fina_alone) : toBool(vars.is_fina_alone);
        const expectedAfterglow = computeIsAfterglow(isSandbox, step, maxStep);
        const expectedNextAnchor = formatNextChapterAnchor({ chapter: chap });
        const globalRecent = derived
            ? derived.result.vars.intimacy_global_recent
            : deriveGlobalRecentFromHistory(chat, chat.length - 1, chap);
        const expectedLedger = formatIntimacyLedger(chap, globalRecent);

        if (chat.length > 0) {
            const lastIdx = chat.length - 1;
            const lastMsg = chat[lastIdx];
            if (lastMsg && !lastMsg.is_user && extractMVUFromMessage(lastMsg)) {
                lastProcessedFingerprint = buildMessageFingerprint(lastIdx, lastMsg);
            } else {
                lastProcessedFingerprint = '';
            }
        } else {
            lastProcessedFingerprint = '';
        }

        updateExploreButtonUI(mode, isFe);

        const targetState = {
            chapter: chap,
            step: step,
            max_step: maxStep,
            is_sandbox_chapter: isSandbox,
            is_free_explore: isFe,
            is_fina_alone: isFa,
            in_afterglow: expectedAfterglow,
            eldoria_explore_mode: mode,
            next_chapter_anchor: expectedNextAnchor,
            intimacy_global_recent: globalRecent,
            intimacy_ledger: expectedLedger
        };

        if (
            !isSameEldoriaState(vars, targetState) ||
            !vars.free_explore_status ||
            !vars.fina_alone_status ||
            !vars.eldoria_explore_mode ||
            !vars.nsfw_play_hint
        ) {
            await updateEldoriaVars({
                ...targetState,
                nsfw_play_hint: vars.nsfw_play_hint || rollNsfwPlayHint(globalRecent, chap)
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
    scheduleMarkChatReady(400);
    setTimeout(() => updateExploreButtonUI(), 500);
});

if (typeof window !== 'undefined' && typeof setTimeout === 'function') {
    scheduleMarkChatReady(1200);
}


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
    if (!isChatReady) {
        isChatReady = true;
    }
    const context = getSTContext();
    if (!context || !Array.isArray(context.chat) || context.chat.length === 0) return;
    await syncStateToFloor(context.chat.length - 1, 'delete', true);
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
    if (lastMsg && !lastMsg.is_user && extractMVUFromMessage(lastMsg)) {
        lastProcessedFingerprint = buildMessageFingerprint(lastIdx, lastMsg);
    } else {
        lastProcessedFingerprint = '';
    }
    await syncStateToFloor(lastIdx, 'swipe_switch', true);
});


// --------------------------------------------------------------------
// 4. 消息生成监听（CHARACTER_MESSAGE_RENDERED + MESSAGE_RECEIVED/GENERATION_ENDED/MESSAGE_EDITED 兜底）
// --------------------------------------------------------------------
async function onEldoriaMessageRendered(messageId, forceReady = false) {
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

        const currentFingerprint = buildMessageFingerprint(msgIdx, lastMsg);
        if (currentFingerprint === lastProcessedFingerprint) {
            return;
        }

        const aiData = extractMVUFromMessage(lastMsg);
        if (!aiData) {
            console.warn('[Eldoria-MVU] 本楼未检测到有效 json:mvu 块，状态保持不变');
            return;
        }

        prevFingerprint = lastProcessedFingerprint;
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

        const globalRecent = deriveGlobalRecentFromHistory(chat, msgIdx, outcome.vars.chapter);
        outcome.vars.next_chapter_anchor = formatNextChapterAnchor(outcome.vars);
        outcome.vars.intimacy_global_recent = globalRecent;
        outcome.vars.intimacy_ledger = formatIntimacyLedger(outcome.vars.chapter, globalRecent);
        outcome.vars.nsfw_play_hint = rollNsfwPlayHint(globalRecent, outcome.vars.chapter);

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
    onEldoriaMessageRendered(lastIdx, true);
});

if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        ELDORIA_NSFW_POOL,
        ELDORIA_PARTNER_ORDER,
        safeParseMVU,
        extractMVUFromMessage,
        formatNextChapterAnchor,
        buildMessageFingerprint,
        normalizeIntimacyActs,
        deriveGlobalRecentFromHistory,
        formatIntimacyLedger,
        rollNsfwPlayHint,
        computePostFloorState,
        deriveStateFromHistory
    };
}
