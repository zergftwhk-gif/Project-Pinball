import { Vec2 } from '../math/Vec2.js';
import { CONFIG } from '../config.js';

/**
 * 挡板实体
 * side: 1 = 左挡板, -1 = 右挡板
 */
export class Flipper {
    constructor(x, y, length, side) {
        this.pivot = new Vec2(x, y);
        this.length = length;
        this.side = side;
        this.angle = side === -1 ? 0.3 : -0.3;
        this.baseAngle = this.angle;
        this.upAngle = side === -1 ? -0.5 : 0.5;
        this.angularVel = 0;
    }

    /**
     * 更新挡板角度
     * @param {number} dt - 时间步长
     * @param {boolean} isActive - 是否被激活（按键按下）
     */
    update(dt, isActive) {
        const target = isActive ? this.upAngle : this.baseAngle;
        const prevAngle = this.angle;
        this.angle += (target - this.angle) * CONFIG.FLIPPER_SPEED * dt * 10;
        this.angularVel = (this.angle - prevAngle) / dt;
    }

    /** 获取挡板末端位置 */
    getTipPos() {
        return new Vec2(
            this.pivot.x + Math.cos(this.angle) * this.length * this.side,
            this.pivot.y + Math.sin(this.angle) * this.length * this.side
        );
    }

    /**
     * 绘制挡板
     * @param {CanvasRenderingContext2D} ctx - 画布上下文
     */
    draw(ctx) {
        const tip = this.getTipPos();
        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineWidth = CONFIG.FLIPPER_WIDTH;
        ctx.strokeStyle = '#38bdf8';
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#38bdf8';
        ctx.beginPath();
        ctx.moveTo(this.pivot.x, this.pivot.y);
        ctx.lineTo(tip.x, tip.y);
        ctx.stroke();
        ctx.restore();
    }
}
