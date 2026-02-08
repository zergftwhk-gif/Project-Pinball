/**
 * 标题场景（占位）
 * 未来用于显示游戏标题画面、开始按钮等
 */
export class TitleScene {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
    }

    /** 绘制标题画面 */
    draw() {
        const ctx = this.ctx;
        const w = this.canvas.width;
        const h = this.canvas.height;

        ctx.clearRect(0, 0, w, h);

        // 背景
        ctx.fillStyle = '#020617';
        ctx.fillRect(0, 0, w, h);

        // 标题文字
        ctx.fillStyle = '#38bdf8';
        ctx.font = 'bold 36px "Segoe UI", system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.shadowBlur = 20;
        ctx.shadowColor = '#38bdf8';
        ctx.fillText('宝可梦弹珠台', w / 2, h / 2 - 40);

        // 副标题
        ctx.fillStyle = '#94a3b8';
        ctx.font = '16px "Segoe UI", system-ui, sans-serif';
        ctx.shadowBlur = 0;
        ctx.fillText('点击屏幕开始游戏', w / 2, h / 2 + 20);

        ctx.textAlign = 'start';
    }
}
