import { CONFIG } from '../config.js';

/**
 * 物理引擎
 * 处理弹珠与墙壁、弹射器、挡板之间的碰撞检测与响应
 */
export class Physics {
    /**
     * 解决所有碰撞
     * @param {Ball} ball - 弹珠
     * @param {Wall[]} walls - 墙壁列表
     * @param {Bumper[]} bumpers - 弹射器列表
     * @param {Flipper[]} flippers - 挡板列表
     * @param {Function} onBumperHit - 弹射器碰撞回调（用于加分）
     * @param {Function} onBallLost - 弹珠丢失回调（用于扣命）
     * @param {number} canvasHeight - 画布高度
     */
    static resolveCollisions(ball, walls, bumpers, flippers, onBumperHit, onBallLost, canvasHeight) {
        // 墙壁碰撞
        walls.forEach(wall => {
            const v1 = ball.pos.sub(wall.p1);
            const v2 = wall.p2.sub(wall.p1);
            const t = Math.max(0, Math.min(1, v1.dot(v2) / v2.dot(v2)));
            const projection = wall.p1.add(v2.mul(t));
            if (ball.pos.sub(projection).mag() < ball.radius) {
                const normal = ball.pos.sub(projection).normalize();
                ball.pos = projection.add(normal.mul(ball.radius));
                const dot = ball.vel.dot(normal);
                if (dot < 0) {
                    ball.vel = ball.vel.sub(normal.mul(2 * dot)).mul(CONFIG.WALL_BOUNCE);
                }
            }
        });

        // 弹射器碰撞
        bumpers.forEach(bumper => {
            const diff = ball.pos.sub(bumper.pos);
            if (diff.mag() < ball.radius + bumper.radius) {
                const normal = diff.normalize();
                ball.pos = bumper.pos.add(normal.mul(ball.radius + bumper.radius));
                const dot = ball.vel.dot(normal);
                ball.vel = ball.vel.sub(normal.mul(2 * dot - CONFIG.BUMPER_BOUNCE));
                bumper.flash = 1;
                onBumperHit(150);
            }
        });

        // 挡板碰撞
        flippers.forEach(f => {
            const p1 = f.pivot;
            const p2 = f.getTipPos();
            const v1 = ball.pos.sub(p1);
            const v2 = p2.sub(p1);
            const t = Math.max(0, Math.min(1, v1.dot(v2) / v2.dot(v2)));
            const projection = p1.add(v2.mul(t));
            if (ball.pos.sub(projection).mag() < ball.radius + CONFIG.FLIPPER_WIDTH / 2) {
                const normal = ball.pos.sub(projection).normalize();
                ball.pos = projection.add(normal.mul(ball.radius + CONFIG.FLIPPER_WIDTH / 2));
                const impactForce = f.angularVel * t * CONFIG.FLIPPER_POWER;
                const dot = ball.vel.dot(normal);
                ball.vel = ball.vel.sub(normal.mul(2 * dot - Math.abs(impactForce)));
            }
        });

        // 弹珠掉出底部
        if (ball.pos.y > canvasHeight + ball.radius * 2) {
            onBallLost();
        }
    }
}
