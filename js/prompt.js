// 提示词生成模块
class PromptGenerator {
    constructor() {
        this.template = `请生成一张竖版儿童识字小报《{{主题/场景}}》，采用 4:5 宽高比，学习小报版式，适合 5-9 岁孩子认字与看图识物。

设计布局：
顶部：大标题《{{标题}}》，卡通手写体
中部：{{主题/场景}}场景插画，明亮温暖风格
底部：词汇列表，包含拼音和汉字标注

核心词汇：
{{核心词汇}}

物品词汇：
{{物品词汇}}

环境词汇：
{{环境词汇}}

要求：
1. 所有重要元素旁添加拼音和汉字标签
2. 色彩鲜艳，适合儿童观看
3. 画面清晰，文字易读
4. 卡通风格，友好亲切`;
    }

    // 生成完整的提示词
    generatePrompt(theme, title) {
        // 智能获取词汇（支持自定义主题）
        const vocabulary = getSmartVocabulary(theme);
        if (!vocabulary) {
            throw new Error(`无法获取主题 "${theme}" 的词汇库`);
        }

        // 格式化词汇
        const formattedVocab = formatVocabularyForPrompt(vocabulary);

        // 替换模板中的占位符
        let prompt = this.template
            .replace(/\{\{主题\/场景\}\}/g, theme)
            .replace(/\{\{标题\}\}/g, title)
            .replace(/\{\{核心词汇\}\}/g, formattedVocab.core)
            .replace(/\{\{物品词汇\}\}/g, formattedVocab.items)
            .replace(/\{\{环境词汇\}\}/g, formattedVocab.environment);

        return prompt;
    }

    // 生成简化版提示词（用于预览）
    generatePreviewPrompt(theme, title) {
        const vocabulary = getSmartVocabulary(theme);
        if (!vocabulary) return '';

        const formattedVocab = formatVocabularyForPrompt(vocabulary);

        return `主题：${theme}
标题：${title}
核心词汇：${formattedVocab.core}
物品词汇：${formattedVocab.items}
环境词汇：${formattedVocab.environment}`;
    }

    // 验证输入参数
    validateInputs(theme, title) {
        const errors = [];

        if (!theme || theme.trim() === '') {
            errors.push('请输入一个主题');
        }

        if (!title || title.trim() === '') {
            errors.push('请输入小报标题');
        }

        if (title && title.length > 20) {
            errors.push('标题长度不能超过20个字符');
        }

        // 所有主题现在都支持，包括自定义主题
        // 不再检查主题是否存在

        return errors;
    }

    // 获取支持的主题列表
    getSupportedThemes() {
        return getThemes();
    }

    // 获取主题的词汇统计信息
    getThemeStats(theme) {
        const vocabulary = getSmartVocabulary(theme);
        if (!vocabulary) return null;

        return {
            core: vocabulary.core.length,
            items: vocabulary.items.length,
            environment: vocabulary.environment.length,
            total: vocabulary.core.length + vocabulary.items.length + vocabulary.environment.length
        };
    }
}

// 导出到全局作用域
if (typeof window !== 'undefined') {
    window.PromptGenerator = PromptGenerator;
}