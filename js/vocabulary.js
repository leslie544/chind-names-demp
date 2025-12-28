// 词汇库数据 - 儿童识字小报专用
const VOCABULARY_DB = {
    "超市": {
        core: [
            { zh: "收银员", pinyin: "shōu yín yuán" },
            { zh: "货架", pinyin: "huò jià" },
            { zh: "购物车", pinyin: "gòu wù chē" },
            { zh: "收银台", pinyin: "shōu yín tái" },
            { zh: "购物篮", pinyin: "gòu wù lán" }
        ],
        items: [
            { zh: "苹果", pinyin: "píng guǒ" },
            { zh: "牛奶", pinyin: "niú nǎi" },
            { zh: "面包", pinyin: "miàn bāo" },
            { zh: "鸡蛋", pinyin: "jī dàn" },
            { zh: "香蕉", pinyin: "xiāng jiāo" },
            { zh: "饼干", pinyin: "bǐng gān" },
            { zh: "可乐", pinyin: "kě lè" },
            { zh: "糖果", pinyin: "táng guǒ" }
        ],
        environment: [
            { zh: "入口", pinyin: "rù kǒu" },
            { zh: "出口", pinyin: "chū kǒu" },
            { zh: "灯", pinyin: "dēng" },
            { zh: "墙", pinyin: "qiáng" },
            { zh: "价格标签", pinyin: "jià gé biāo qiān" }
        ]
    },
    "医院": {
        core: [
            { zh: "医生", pinyin: "yī shēng" },
            { zh: "护士", pinyin: "hù shi" },
            { zh: "病床", pinyin: "bìng chuáng" },
            { zh: "病人", pinyin: "bìng rén" },
            { zh: "救护车", pinyin: "jiù hù chē" }
        ],
        items: [
            { zh: "药", pinyin: "yào" },
            { zh: "针筒", pinyin: "zhēn tǒng" },
            { zh: "体温计", pinyin: "tǐ wēn jì" },
            { zh: "口罩", pinyin: "kǒu zhào" },
            { zh: "听诊器", pinyin: "tīng zhěn qì" },
            { zh: "血压计", pinyin: "xuè yā jì" },
            { zh: "药片", pinyin: "yào piàn" },
            { zh: "绷带", pinyin: "bēng dài" }
        ],
        environment: [
            { zh: "挂号处", pinyin: "guà hào chù" },
            { zh: "药房", pinyin: "yào fáng" },
            { zh: "急诊室", pinyin: "jí zhěn shì" },
            { zh: "手术室", pinyin: "shǒu shù shì" },
            { zh: "候诊室", pinyin: "hòu zhěn shì" }
        ]
    },
    "公园": {
        core: [
            { zh: "长椅", pinyin: "cháng yǐ" },
            { zh: "花坛", pinyin: "huā tán" },
            { zh: "喷泉", pinyin: "pēn quán" },
            { zh: "游乐场", pinyin: "yóu lè chǎng" },
            { zh: "小桥", pinyin: "xiǎo qiáo" }
        ],
        items: [
            { zh: "花", pinyin: "huā" },
            { zh: "树", pinyin: "shù" },
            { zh: "鸟", pinyin: "niǎo" },
            { zh: "蝴蝶", pinyin: "hú dié" },
            { zh: "气球", pinyin: "qì qiú" },
            { zh: "风筝", pinyin: "fēng zheng" },
            { zh: "足球", pinyin: "zú qiú" },
            { zh: "自行车", pinyin: "zì xíng chē" }
        ],
        environment: [
            { zh: "大门", pinyin: "dà mén" },
            { zh: "小路", pinyin: "xiǎo lù" },
            { zh: "草坪", pinyin: "cǎo píng" },
            { zh: "池塘", pinyin: "chí táng" },
            { zh: "假山", pinyin: "jiǎ shān" }
        ]
    },
    "学校": {
        core: [
            { zh: "老师", pinyin: "lǎo shī" },
            { zh: "学生", pinyin: "xué sheng" },
            { zh: "黑板", pinyin: "hēi bǎn" },
            { zh: "课桌", pinyin: "kè zhuō" },
            { zh: "讲台", pinyin: "jiǎng tái" }
        ],
        items: [
            { zh: "书", pinyin: "shū" },
            { zh: "铅笔", pinyin: "qiān bǐ" },
            { zh: "橡皮", pinyin: "xiàng pí" },
            { zh: "书包", pinyin: "shū bāo" },
            { zh: "字典", pinyin: "zì diǎn" },
            { zh: "地球仪", pinyin: "dì qiú yí" },
            { zh: "尺子", pinyin: "chǐ zi" },
            { zh: "文具盒", pinyin: "wén jù hé" }
        ],
        environment: [
            { zh: "教室", pinyin: "jiào shì" },
            { zh: "操场", pinyin: "cāo chǎng" },
            { zh: "图书馆", pinyin: "tú shū guǎn" },
            { zh: "食堂", pinyin: "shí táng" },
            { zh: "校门", pinyin: "xiào mén" }
        ]
    },
    "家庭": {
        core: [
            { zh: "爸爸", pinyin: "bà ba" },
            { zh: "妈妈", pinyin: "mā ma" },
            { zh: "沙发", pinyin: "shā fā" },
            { zh: "餐桌", pinyin: "cān zhuō" },
            { zh: "床", pinyin: "chuáng" }
        ],
        items: [
            { zh: "电视", pinyin: "diàn shì" },
            { zh: "冰箱", pinyin: "bīng xiāng" },
            { zh: "电话", pinyin: "diàn huà" },
            { zh: "杯子", pinyin: "bēi zi" },
            { zh: "碗", pinyin: "wǎn" },
            { zh: "筷子", pinyin: "kuài zi" },
            { zh: "钟表", pinyin: "zhōng biǎo" },
            { zh: "台灯", pinyin: "tái dēng" }
        ],
        environment: [
            { zh: "门", pinyin: "mén" },
            { zh: "窗户", pinyin: "chuāng hu" },
            { zh: "地板", pinyin: "dì bǎn" },
            { zh: "天花板", pinyin: "tiān huā bǎn" },
            { zh: "阳台", pinyin: "yáng tái" }
        ]
    },
    "动物园": {
        core: [
            { zh: "狮子", pinyin: "shī zi" },
            { zh: "猴子", pinyin: "hóu zi" },
            { zh: "大象", pinyin: "dà xiàng" },
            { zh: "熊猫", pinyin: "xióng māo" },
            { zh: "长颈鹿", pinyin: "cháng jǐng lù" }
        ],
        items: [
            { zh: "老虎", pinyin: "lǎo hǔ" },
            { zh: "兔子", pinyin: "tù zi" },
            { zh: "孔雀", pinyin: "kǒng què" },
            { zh: "鹦鹉", pinyin: "yīng wǔ" },
            { zh: "斑马", pinyin: "bān mǎ" },
            { zh: "河马", pinyin: "hé mǎ" },
            { zh: "袋鼠", pinyin: "dài shǔ" },
            { zh: "企鹅", pinyin: "qǐ é" }
        ],
        environment: [
            { zh: "笼子", pinyin: "lóng zi" },
            { zh: "池塘", pinyin: "chí táng" },
            { zh: "假山", pinyin: "jiǎ shān" },
            { zh: "树木", pinyin: "shù mù" },
            { zh: "指示牌", pinyin: "zhǐ shì pái" }
        ]
    }
};

// 获取所有主题列表
function getThemes() {
    return Object.keys(VOCABULARY_DB);
}

// 根据主题获取词汇
function getVocabularyByTheme(theme) {
    return VOCABULARY_DB[theme] || null;
}

// 通用词汇库 - 用于自定义主题
const GENERAL_VOCABULARY = {
    core: [
        { zh: "人物", pinyin: "rén wù" },
        { zh: "小朋友", pinyin: "xiǎo péng yǒu" },
        { zh: "老师", pinyin: "lǎo shī" },
        { zh: "家长", pinyin: "jiā zhǎng" },
        { zh: "工作人员", pinyin: "gōng zuò rén yuán" }
    ],
    items: [
        { zh: "桌子", pinyin: "zhuō zi" },
        { zh: "椅子", pinyin: "yǐ zi" },
        { zh: "书", pinyin: "shū" },
        { zh: "笔", pinyin: "bǐ" },
        { zh: "门", pinyin: "mén" },
        { zh: "窗户", pinyin: "chuāng hu" },
        { zh: "灯", pinyin: "dēng" },
        { zh: "电脑", pinyin: "diàn nǎo" }
    ],
    environment: [
        { zh: "建筑", pinyin: "jiàn zhù" },
        { zh: "道路", pinyin: "dào lù" },
        { zh: "树木", pinyin: "shù mù" },
        { zh: "花草", pinyin: "huā cǎo" },
        { zh: "指示牌", pinyin: "zhǐ shì pái" }
    ]
};

// 主题相关的动态词汇库
const THEME_SPECIFIC_VOCAB = {
    "水果店": {
        core: [{ zh: "水果", pinyin: "shuǐ guǒ" }, { zh: "店主", pinyin: "diàn zhǔ" }],
        items: [{ zh: "苹果", pinyin: "píng guǒ" }, { zh: "香蕉", pinyin: "xiāng jiāo" }],
        environment: [{ zh: "货架", pinyin: "huò jià" }]
    },
    "玩具店": {
        core: [{ zh: "玩具", pinyin: "wán jù" }, { zh: "店员", pinyin: "diàn yuán" }],
        items: [{ zh: "娃娃", pinyin: "wá wa" }, { zh: "汽车", pinyin: "qì chē" }],
        environment: [{ zh: "展示柜", pinyin: "zhǎn shì guì" }]
    },
    "面包店": {
        core: [{ zh: "面包", pinyin: "miàn bāo" }, { zh: "面包师", pinyin: "miàn bāo shī" }],
        items: [{ zh: "蛋糕", pinyin: "dàn gāo" }, { zh: "饼干", pinyin: "bǐng gān" }],
        environment: [{ zh: "烤箱", pinyin: "kǎo xiāng" }]
    },
    "书店": {
        core: [{ zh: "书", pinyin: "shū" }, { zh: "店员", pinyin: "diàn yuán" }],
        items: [{ zh: "故事书", pinyin: "gù shi shū" }, { zh: "字典", pinyin: "zì diǎn" }],
        environment: [{ zh: "书架", pinyin: "shū jià" }]
    },
    "餐厅": {
        core: [{ zh: "服务员", pinyin: "fú wù yuán" }, { zh: "厨师", pinyin: "chú shī" }],
        items: [{ zh: "饭菜", pinyin: "fàn cài" }, { zh: "餐具", pinyin: "cān jù" }],
        environment: [{ zh: "餐桌", pinyin: "cān zhuō" }]
    },
    "银行": {
        core: [{ zh: "银行职员", pinyin: "yín háng zhí yuán" }, { zh: "顾客", pinyin: "gù kè" }],
        items: [{ zh: "钱", pinyin: "qián" }, { zh: "银行卡", pinyin: "yín háng kǎ" }],
        environment: [{ zh: "柜台", pinyin: "guì tái" }]
    }
};

// 格式化词汇为提示词所需的格式
function formatVocabularyForPrompt(vocabulary) {
    if (!vocabulary) return '';

    const core = vocabulary.core.map(v => `${v.pinyin} ${v.zh}`).join(', ');
    const items = vocabulary.items.map(v => `${v.pinyin} ${v.zh}`).join(', ');
    const environment = vocabulary.environment.map(v => `${v.pinyin} ${v.zh}`).join(', ');

    return {
        core,
        items,
        environment
    };
}

// 智能获取词汇（支持自定义主题）
function getSmartVocabulary(theme) {
    // 首先检查预定义主题
    if (VOCABULARY_DB[theme]) {
        return VOCABULARY_DB[theme];
    }

    // 检查主题特定词汇
    if (THEME_SPECIFIC_VOCAB[theme]) {
        // 合并通用词汇和特定词汇
        return {
            core: [...THEME_SPECIFIC_VOCAB[theme].core, ...GENERAL_VOCABULARY.core.slice(0, 3)],
            items: [...THEME_SPECIFIC_VOCAB[theme].items, ...GENERAL_VOCABULARY.items.slice(0, 6)],
            environment: [...THEME_SPECIFIC_VOCAB[theme].environment, ...GENERAL_VOCABULARY.environment.slice(0, 3)]
        };
    }

    // 对于完全自定义的主题，使用通用词汇库但调整名称
    return {
        core: GENERAL_VOCABULARY.core.map(v => ({ ...v })),
        items: GENERAL_VOCABULARY.items.map(v => ({ ...v })),
        environment: GENERAL_VOCABULARY.environment.map(v => ({ ...v }))
    };
}

// 获取所有主题建议
function getThemeSuggestions() {
    return [...getThemes(), ...Object.keys(THEME_SPECIFIC_VOCAB)];
}

// 导出所有函数（使它们在全局可用）
if (typeof window !== 'undefined') {
    window.getVocabularyByTheme = getVocabularyByTheme;
    window.formatVocabularyForPrompt = formatVocabularyForPrompt;
    window.getSmartVocabulary = getSmartVocabulary;
    window.getThemeSuggestions = getThemeSuggestions;
    window.getThemes = getThemes;
}