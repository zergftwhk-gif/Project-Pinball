import { Vec2 } from '../math/Vec2.js';

/**
 * 墙壁实体
 * 由两个端点定义的线段
 */
export class Wall {
    /**
     * @param {Vec2} p1 - 起点
     * @param {Vec2} p2 - 终点
     */
    constructor(p1, p2) {
        this.p1 = p1;
        this.p2 = p2;
    }

    /**
     * 绘制墙壁
     * @param {CanvasRenderingContext2D} ctx - 画布上下文
     */
    draw(ctx) {
        ctx.save();
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(this.p1.x, this.p1.y);
        ctx.lineTo(this.p2.x, this.p2.y);
        ctx.stroke();
        ctx.restore();
    }
}
