import { Vec2 } from '../math/Vec2.js';
import { CONFIG } from '../config.js';

/**
 * 弹珠实体
 */
export class Ball {
    constructor(x, y) {
        this.pos = new Vec2(x, y);
        this.vel = new Vec2(-1.5, 1);
        this.radius = CONFIG.BALL_RADIUS;
    }

    /**
     * 更新弹珠物理状态
     * @param {number} dt - 时间步长
     */
    update(dt) {
        // 施加重力
        this.vel.y += CONFIG.GRAVITY * dt;

        // 施加摩擦力
        this.vel = this.vel.mul(Math.pow(CONFIG.FRICTION, dt));

        // 限速
        if (this.vel.mag() > CONFIG.MAX_VELOCITY) {
            this.vel = this.vel.normalize().mul(CONFIG.MAX_VELOCITY);
        }

        // 更新位置
        this.pos = this.pos.add(this.vel.mul(dt * 60));
    }

    /**
     * 绘制弹珠
     * @param {CanvasRenderingContext2D} ctx - 画布上下文
     */
    draw(ctx) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.pos.x, this.pos.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.shadowBlur = 15;
        ctx.shadowColor = '#fff';
        ctx.fill();
        ctx.restore();
    }
}
