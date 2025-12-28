// 主应用逻辑
class App {
    constructor() {
        this.promptGenerator = new PromptGenerator();
        this.api = null;
        this.currentPrompt = '';
        this.history = this.loadHistory();

        this.initElements();
        this.initEventListeners();
        this.loadSavedApiKey();
        this.renderHistory();
    }

    // 初始化 DOM 元素
    initElements() {
        // 输入元素
        this.themeInput = document.getElementById('theme-input');
        this.titleInput = document.getElementById('title-input');
        this.apiKeyInput = document.getElementById('api-key-input');
        this.generateBtn = document.getElementById('generate-btn');
        this.themeHelpBtn = document.getElementById('theme-help-btn');
        this.openNewTabBtn = document.getElementById('open-new-tab-btn');

        // 提示词预览
        this.promptPreviewSection = document.querySelector('.prompt-preview-section');
        this.togglePromptBtn = document.getElementById('toggle-prompt-btn');
        this.toggleText = document.getElementById('toggle-text');
        this.copyPromptBtn = document.getElementById('copy-prompt-btn');
        this.promptContent = document.getElementById('prompt-content');
        this.promptText = document.getElementById('prompt-text');

        // 进度显示
        this.progressSection = document.getElementById('progress-section');
        this.progressText = document.getElementById('progress-text');
        this.progressFill = document.querySelector('.progress-fill');

        // 结果显示
        this.resultSection = document.getElementById('result-section');
        this.resultImage = document.getElementById('result-image');
        this.downloadBtn = document.getElementById('download-btn');
        this.regenerateBtn = document.getElementById('regenerate-btn');
        this.newCreateBtn = document.getElementById('new-create-btn');

        // 错误显示
        this.errorSection = document.getElementById('error-section');
        this.errorText = document.getElementById('error-text');
        this.retryBtn = document.getElementById('retry-btn');

        // 历史记录
        this.historyList = document.getElementById('history-list');

        // 图片预览模态框
        this.imageModal = document.getElementById('image-modal');
        this.modalImage = document.getElementById('modal-image');
        this.modalClose = document.querySelector('.close');
    }

    // 初始化事件监听器
    initEventListeners() {
        // 输入验证
        this.themeInput.addEventListener('input', () => this.validateInputs());
        this.titleInput.addEventListener('input', () => this.validateInputs());
        this.apiKeyInput.addEventListener('input', () => {
            this.validateInputs();
            this.saveApiKey();
        });

        // 生成按钮
        this.generateBtn.addEventListener('click', () => this.handleGenerate());

        // 主题帮助按钮
        this.themeHelpBtn.addEventListener('click', () => this.showThemeHelp());

        // 提示词预览
        this.togglePromptBtn.addEventListener('click', () => this.togglePromptPreview());
        this.copyPromptBtn.addEventListener('click', () => this.copyPrompt());

        // 结果操作
        this.downloadBtn.addEventListener('click', () => this.downloadImage());
        this.openNewTabBtn.addEventListener('click', () => this.openInNewTab());
        this.regenerateBtn.addEventListener('click', () => this.regenerate());
        this.newCreateBtn.addEventListener('click', () => this.newCreate());

        // 错误重试
        this.retryBtn.addEventListener('click', () => this.handleGenerate());

        // 图片预览
        this.resultImage.addEventListener('click', () => this.showImageModal());
        this.modalClose.addEventListener('click', () => this.hideImageModal());
        this.imageModal.addEventListener('click', (e) => {
            if (e.target === this.imageModal) {
                this.hideImageModal();
            }
        });

        // 键盘快捷键
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey || e.metaKey) {
                switch(e.key) {
                    case 'Enter':
                        e.preventDefault();
                        if (!this.generateBtn.disabled) {
                            this.handleGenerate();
                        }
                        break;
                    case 's':
                        e.preventDefault();
                        if (this.resultSection.style.display !== 'none') {
                            this.downloadImage();
                        }
                        break;
                }
            }

            if (e.key === 'Escape') {
                this.hideImageModal();
            }
        });
    }

    // 显示主题帮助
    showThemeHelp() {
        const helpText = `支持的主题示例：

预定义主题：
• 超市 • 医院 • 公园 • 学校 • 家庭 • 动物园

扩展主题：
• 水果店 • 玩具店 • 面包店 • 书店 • 餐厅 • 银行

自定义主题：
你可以输入任何主题，系统会使用通用词汇库生成相关内容。`;

        this.showMessage(helpText, 8000);
    }

    // 验证输入
    validateInputs() {
        const theme = this.themeInput.value.trim();
        const title = this.titleInput.value.trim();
        const apiKey = this.apiKeyInput.value.trim();

        const errors = this.promptGenerator.validateInputs(theme, title);

        // 验证 API Key
        if (!apiKey) {
            errors.push('请输入 API Key');
        } else if (!NanoBananaAPI.validateApiKey(apiKey)) {
            errors.push('API Key 格式不正确');
            // 在控制台输出详细信息帮助调试
            console.log('API Key 验证失败:', {
                length: apiKey.length,
                first10: apiKey.substring(0, 10),
                last10: apiKey.substring(apiKey.length - 10)
            });
        }

        // 更新按钮状态
        const wasDisabled = this.generateBtn.disabled;
        this.generateBtn.disabled = errors.length > 0;

        // 如果按钮状态改变，输出调试信息
        if (wasDisabled !== this.generateBtn.disabled) {
            console.log('按钮状态更新:', {
                disabled: this.generateBtn.disabled,
                errors: errors,
                inputs: {
                    theme: theme,
                    title: title,
                    apiKeyLength: apiKey.length
                }
            });
        }

        // 实时显示错误提示
        if (errors.length > 0) {
            // 在输入框下方显示错误提示
            this.showInputErrors(errors);
        } else {
            this.hideInputErrors();
        }

        return errors;
    }

    // 显示输入错误提示
    showInputErrors(errors) {
        // 移除旧的错误提示
        this.hideInputErrors();

        // 创建错误提示元素
        const errorDiv = document.createElement('div');
        errorDiv.className = 'input-errors';
        errorDiv.style.cssText = `
            color: #d32f2f;
            font-size: 14px;
            margin-top: 5px;
            padding: 10px;
            background: #ffebee;
            border-radius: 4px;
            border-left: 3px solid #d32f2f;
        `;
        errorDiv.textContent = errors[0]; // 只显示第一个错误

        // 在 API Key 输入框后添加错误提示
        this.apiKeyInput.parentNode.appendChild(errorDiv);
    }

    // 隐藏输入错误提示
    hideInputErrors() {
        const errorDiv = this.apiKeyInput.parentNode.querySelector('.input-errors');
        if (errorDiv) {
            errorDiv.remove();
        }
    }

    // 处理生成
    async handleGenerate() {
        const errors = this.validateInputs();
        if (errors.length > 0) {
            this.showError(errors.join('<br>'));
            return;
        }

        const theme = this.themeInput.value.trim();
        const title = this.titleInput.value.trim();
        const apiKey = this.apiKeyInput.value.trim();

        try {
            // 初始化 API
            this.api = new NanoBananaAPI(apiKey);

            // 生成提示词
            this.currentPrompt = this.promptGenerator.generatePrompt(theme, title);
            this.showPromptPreview();

            // 显示进度
            this.showProgress('正在创建任务...');

            // 生成图片
            const result = await this.api.generateImage(this.currentPrompt, {
                onProgress: (progress) => {
                    this.updateProgress(progress);
                }
            });

            if (result.success) {
                // 保存到历史记录
                this.addToHistory({
                    theme,
                    title,
                    imageUrl: result.imageUrl,
                    prompt: this.currentPrompt,
                    timestamp: new Date().toISOString(),
                    taskId: result.taskId,
                    costTime: result.costTime
                });

                // 显示结果
                this.showResult(result.imageUrl);
            } else {
                this.showError(result.error);
            }
        } catch (error) {
            this.showError(error.message);
        }
    }

    // 显示提示词预览
    showPromptPreview() {
        this.promptText.textContent = this.currentPrompt;
        this.promptPreviewSection.style.display = 'block';
    }

    // 切换提示词显示
    togglePromptPreview() {
        if (this.promptContent.style.display === 'none') {
            this.promptContent.style.display = 'block';
            this.toggleText.textContent = '隐藏提示词';
        } else {
            this.promptContent.style.display = 'none';
            this.toggleText.textContent = '显示提示词';
        }
    }

    // 复制提示词
    async copyPrompt() {
        try {
            await navigator.clipboard.writeText(this.currentPrompt);
            this.showMessage('提示词已复制到剪贴板');
        } catch (error) {
            // 降级方案
            this.copyToClipboardFallback(this.currentPrompt);
        }
    }

    // 降级复制方案
    copyToClipboardFallback(text) {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        this.showMessage('提示词已复制到剪贴板');
    }

    // 显示进度
    showProgress(message) {
        this.hideAllSections();
        this.progressSection.style.display = 'block';
        this.progressText.textContent = message;
        this.progressFill.style.width = '30%';
    }

    // 更新进度
    updateProgress(progress) {
        this.progressText.textContent = progress.message;

        // 模拟进度条动画
        const percent = Math.min(90, progress.attempts * 10);
        this.progressFill.style.width = `${percent}%`;
    }

    // 显示结果
    showResult(imageUrl) {
        this.hideAllSections();
        this.resultSection.style.display = 'block';
        this.resultImage.src = imageUrl;
        this.progressFill.style.width = '100%';

        // 添加图片加载事件
        this.resultImage.onload = () => {
            console.log('图片尺寸:', {
                width: this.resultImage.naturalWidth,
                height: this.resultImage.naturalHeight
            });
        };

        // 显示使用提示
        setTimeout(() => {
            this.showMessage('💡 点击图片可全屏查看，使用下载按钮保存完整图片', 4000);
        }, 1000);
    }

    // 显示错误
    showError(message) {
        this.hideAllSections();
        this.errorSection.style.display = 'block';
        this.errorText.innerHTML = message;
    }

    // 显示消息（临时）
    showMessage(message, duration = 3000) {
        const messageEl = document.createElement('div');
        messageEl.className = 'toast-message';
        messageEl.textContent = message;
        messageEl.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: #4CAF50;
            color: white;
            padding: 12px 24px;
            border-radius: 4px;
            box-shadow: 0 2px 10px rgba(0,0,0,0.2);
            z-index: 10000;
            animation: slideDown 0.3s ease;
        `;

        document.body.appendChild(messageEl);

        setTimeout(() => {
            messageEl.style.animation = 'slideUp 0.3s ease';
            setTimeout(() => {
                document.body.removeChild(messageEl);
            }, 300);
        }, duration);
    }

    // 隐藏所有区域
    hideAllSections() {
        this.progressSection.style.display = 'none';
        this.resultSection.style.display = 'none';
        this.errorSection.style.display = 'none';
    }

    // 下载图片
    async downloadImage() {
        try {
            // 获取图片 URL
            const imageUrl = this.resultImage.src;

            // 创建新标签页打开图片（这样可以确保看到完整图片）
            const newWindow = window.open(imageUrl, '_blank');

            // 同时尝试直接下载
            const response = await fetch(imageUrl);
            const blob = await response.blob();

            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `识字小报_${this.titleInput.value.trim()}_${Date.now()}.png`;

            // 触发下载
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            // 清理
            window.URL.revokeObjectURL(url);

            // 提示用户
            this.showMessage('图片已开始下载，同时在新标签页打开查看完整图片', 5000);
        } catch (error) {
            console.error('下载失败:', error);

            // 降级方案：只在新标签页打开
            window.open(this.resultImage.src, '_blank');
            this.showMessage('已在新标签页打开图片，请右键保存', 3000);
        }
    }

    // 重新生成
    regenerate() {
        this.handleGenerate();
    }

    // 创建新的
    newCreate() {
        // 重置表单
        this.themeInput.value = '';
        this.titleInput.value = '';
        this.hideAllSections();
        this.promptPreviewSection.style.display = 'none';
        this.generateBtn.disabled = true;
    }

    // 显示图片模态框
    showImageModal() {
        // 创建全屏查看
        const fullscreenDiv = document.createElement('div');
        fullscreenDiv.className = 'image-fullscreen';
        fullscreenDiv.innerHTML = `<img src="${this.resultImage.src}" alt="全屏查看">`;

        // 添加关闭功能
        fullscreenDiv.addEventListener('click', () => {
            document.body.removeChild(fullscreenDiv);
        });

        // ESC 键关闭
        const handleESC = (e) => {
            if (e.key === 'Escape') {
                document.body.removeChild(fullscreenDiv);
                document.removeEventListener('keydown', handleESC);
            }
        };
        document.addEventListener('keydown', handleESC);

        document.body.appendChild(fullscreenDiv);
    }

    // 隐藏图片模态框（保留原方法以防兼容性）
    hideImageModal() {
        if (this.imageModal) {
            this.imageModal.style.display = 'none';
        }
        document.body.style.overflow = '';
    }

    // 新窗口打开图片
    openInNewTab() {
        if (this.resultImage && this.resultImage.src) {
            window.open(this.resultImage.src, '_blank');
            this.showMessage('图片已在新窗口打开', 2000);
        }
    }

    // 保存 API Key 到本地存储
    saveApiKey() {
        const apiKey = this.apiKeyInput.value.trim();
        if (apiKey) {
            localStorage.setItem('nano_banana_api_key', apiKey);
        }
    }

    // 加载保存的 API Key
    loadSavedApiKey() {
        const savedApiKey = localStorage.getItem('nano_banana_api_key');
        if (savedApiKey) {
            this.apiKeyInput.value = savedApiKey;
            this.validateInputs();
        }
    }

    // 添加到历史记录
    addToHistory(item) {
        this.history.unshift(item);
        // 最多保留 50 条记录
        if (this.history.length > 50) {
            this.history = this.history.slice(0, 50);
        }
        this.saveHistory();
        this.renderHistory();
    }

    // 保存历史记录
    saveHistory() {
        localStorage.setItem('app_history', JSON.stringify(this.history));
    }

    // 加载历史记录
    loadHistory() {
        const saved = localStorage.getItem('app_history');
        return saved ? JSON.parse(saved) : [];
    }

    // 渲染历史记录
    renderHistory() {
        if (this.history.length === 0) {
            this.historyList.innerHTML = '<p class="empty-message">暂无生成记录</p>';
            return;
        }

        this.historyList.innerHTML = this.history.map((item, index) => `
            <div class="history-item" data-index="${index}">
                <img src="${item.imageUrl}" alt="${item.title}" loading="lazy">
                <div class="history-item-title">${item.title}</div>
                <div class="history-item-theme">主题：${item.theme}</div>
                <div class="history-item-date">${this.formatDate(item.timestamp)}</div>
            </div>
        `).join('');

        // 添加点击事件
        this.historyList.querySelectorAll('.history-item').forEach(item => {
            item.addEventListener('click', () => {
                const index = parseInt(item.dataset.index);
                this.loadFromHistory(index);
            });
        });
    }

    // 从历史记录加载
    loadFromHistory(index) {
        const item = this.history[index];
        if (!item) return;

        // 填充表单
        this.themeInput.value = item.theme;
        this.titleInput.value = item.title;
        this.currentPrompt = item.prompt;

        // 显示结果
        this.hideAllSections();
        this.showResult(item.imageUrl);
        this.showPromptPreview();

        // 滚动到顶部
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // 格式化日期
    formatDate(timestamp) {
        const date = new Date(timestamp);
        const now = new Date();
        const diff = now - date;

        if (diff < 60000) { // 1分钟内
            return '刚刚';
        } else if (diff < 3600000) { // 1小时内
            return `${Math.floor(diff / 60000)}分钟前`;
        } else if (diff < 86400000) { // 1天内
            return `${Math.floor(diff / 3600000)}小时前`;
        } else {
            return date.toLocaleDateString('zh-CN');
        }
    }
}

// 添加动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            transform: translate(-50%, -100%);
            opacity: 0;
        }
        to {
            transform: translate(-50%, 0);
            opacity: 1;
        }
    }

    @keyframes slideUp {
        from {
            transform: translate(-50%, 0);
            opacity: 1;
        }
        to {
            transform: translate(-50%, -100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});