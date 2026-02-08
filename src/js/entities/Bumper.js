import { Vec2 } from '../math/Vec2.js';

/**
 * 弹射器实体
 * 弹珠碰到后会被弹开并得分
 */
export class Bumper {
    constructor(x, y, radius, color = '#f43f5e') {
        this.pos = new Vec2(x, y);
        this.radius = radius;
        this.color = color;
        this.flash = 0; // 碰撞闪烁效果计时
    }

    /**
     * 绘制弹射器
     * @param {CanvasRenderingContext2D} ctx - 画布上下文
     */
    draw(ctx) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.pos.x, this.pos.y, this.radius, 0, Math.PI * 2);
        ctx.lineWidth = 3;
        ctx.strokeStyle = this.color;
        ctx.fillStyle = this.flash > 0 ? '#fff' : 'rgba(244, 63, 94, 0.1)';
        ctx.shadowBlur = this.flash > 0 ? 30 : 10;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        if (this.flash > 0) this.flash -= 0.1;
    }
}
