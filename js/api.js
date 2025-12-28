// Nano Banana Pro API 调用封装
class NanoBananaAPI {
    constructor(apiKey) {
        this.apiKey = apiKey;
        this.baseURL = 'https://api.kie.ai/api/v1/jobs';
        this.headers = {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json'
        };
    }

    // 创建生成任务
    async createTask(prompt, options = {}) {
        const requestData = {
            model: 'nano-banana-pro',
            input: {
                prompt: prompt,
                image_input: [],
                aspect_ratio: options.aspectRatio || '2:3', // 更接近竖版 A4 的比例
                resolution: options.resolution || '4K',
                output_format: options.outputFormat || 'png'
            },
            callBackUrl: options.callBackUrl || null
        };

        console.log('创建任务请求数据:', requestData);

        try {
            const response = await fetch(`${this.baseURL}/createTask`, {
                method: 'POST',
                headers: this.headers,
                body: JSON.stringify(requestData)
            });

            console.log('创建任务响应状态:', response.status);

            const data = await response.json();
            console.log('创建任务响应数据:', data);

            if (data.code !== 200) {
                let errorMsg = data.msg || '创建任务失败';
                if (data.code === 401) {
                    errorMsg = 'API Key 无效，请检查你的 API Key 是否正确';
                } else if (data.code === 402) {
                    errorMsg = '账户余额不足，请充值后重试';
                } else if (data.code === 429) {
                    errorMsg = '请求过于频繁，请稍后再试';
                }
                throw new APIError(errorMsg, data.code);
            }

            return data.data.taskId;
        } catch (error) {
            if (error instanceof APIError) {
                throw error;
            }

            // 处理网络错误
            if (error.name === 'TypeError' && error.message.includes('fetch')) {
                throw new APIError('网络连接失败，请检查网络连接', 0);
            }

            throw new APIError('网络请求失败: ' + error.message, 500);
        }
    }

    // 查询任务状态
    async queryTask(taskId) {
        try {
            console.log(`查询任务状态: ${taskId}`);
            const response = await fetch(`${this.baseURL}/recordInfo?taskId=${taskId}`, {
                method: 'GET',
                headers: this.headers
            });

            console.log(`查询任务响应状态: ${response.status}`);

            const data = await response.json();
            console.log(`查询任务响应数据:`, data);

            if (data.code !== 200) {
                throw new APIError(data.msg || '查询任务失败', data.code);
            }

            // 安全解析 JSON
            let param = {};
            let result = null;

            try {
                param = data.data.param ? JSON.parse(data.data.param) : {};
            } catch (e) {
                console.warn('解析 param 失败:', e);
            }

            try {
                result = data.data.resultJson ? JSON.parse(data.data.resultJson) : null;
            } catch (e) {
                console.warn('解析 resultJson 失败:', e);
            }

            return {
                taskId: data.data.taskId,
                state: data.data.state, // waiting, success, fail
                param: param,
                result: result,
                failCode: data.data.failCode,
                failMsg: data.data.failMsg,
                costTime: data.data.costTime,
                completeTime: data.data.completeTime,
                createTime: data.data.createTime
            };
        } catch (error) {
            if (error instanceof APIError) {
                throw error;
            }
            throw new APIError('查询任务失败: ' + error.message, 500);
        }
    }

    // 轮询任务直到完成
    async pollTask(taskId, options = {}) {
        const {
            interval = 2000, // 轮询间隔 2 秒
            timeout = 300000, // 超时时间 5 分钟
            onProgress = null // 进度回调函数
        } = options;

        const startTime = Date.now();
        let attempts = 0;

        return new Promise((resolve, reject) => {
            const poll = async () => {
                try {
                    attempts++;
                    const elapsed = Date.now() - startTime;

                    // 检查超时
                    if (elapsed > timeout) {
                        reject(new APIError('任务超时', 408));
                        return;
                    }

                    // 调用进度回调
                    if (onProgress) {
                        onProgress({
                            attempts,
                            elapsed,
                            message: `正在查询任务状态... (第${attempts}次)`
                        });
                    }

                    // 查询任务状态
                    const result = await this.queryTask(taskId);

                    if (result.state === 'success') {
                        // 任务成功
                        resolve(result);
                    } else if (result.state === 'fail') {
                        // 任务失败
                        reject(new APIError(
                            result.failMsg || '任务执行失败',
                            result.failCode || 500
                        ));
                    } else {
                        // 继续等待
                        setTimeout(poll, interval);
                    }
                } catch (error) {
                    reject(error);
                }
            };

            // 开始轮询
            poll();
        });
    }

    // 生成图片（完整流程）
    async generateImage(prompt, options = {}) {
        try {
            // 1. 创建任务
            const taskId = await this.createTask(prompt, options);

            // 2. 轮询直到完成
            const result = await this.pollTask(taskId, {
                ...options.polling,
                onProgress: options.onProgress
            });

            // 3. 返回结果
            if (result.result && result.result.resultUrls) {
                return {
                    success: true,
                    taskId: taskId,
                    imageUrl: result.result.resultUrls[0],
                    costTime: result.costTime,
                    completeTime: result.completeTime
                };
            } else {
                throw new APIError('生成成功但未返回图片URL', 500);
            }
        } catch (error) {
            return {
                success: false,
                error: error.message,
                code: error.code || 500
            };
        }
    }

    // 设置 API Key
    setApiKey(apiKey) {
        this.apiKey = apiKey;
        this.headers.Authorization = `Bearer ${apiKey}`;
    }

    // 验证 API Key 格式
    static validateApiKey(apiKey) {
        if (!apiKey || typeof apiKey !== 'string') {
            return false;
        }

        // 简化验证：只检查长度，不做格式限制
        // Nano Banana Pro API Key 通常是 30-50 个字符
        const trimmed = apiKey.trim();
        return trimmed.length >= 10 && trimmed.length <= 200;
    }
}

// 自定义错误类
class APIError extends Error {
    constructor(message, code) {
        super(message);
        this.name = 'APIError';
        this.code = code;
    }
}

// 导出类和错误
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { NanoBananaAPI, APIError };
}