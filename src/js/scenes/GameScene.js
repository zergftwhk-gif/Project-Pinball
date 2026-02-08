import { CONFIG } from '../config.js';
import { Vec2 } from '../math/Vec2.js';
import { Ball } from '../entities/Ball.js';
import { Flipper } from '../entities/Flipper.js';
import { Bumper } from '../entities/Bumper.js';
import { Wall } from '../entities/Wall.js';
import { Physics } from '../engine/Physics.js';
import { Renderer } from '../engine/Renderer.js';
import { HUD } from '../ui/HUD.js';
import { GameOverPanel } from '../ui/GameOverPanel.js';

/**
 * 主游戏场景
 * 管理游戏状态、实体和主循环
 */
export class GameScene {
    /**
     * @param {HTMLCanvasElement} canvas - 画布元素
     * @param {import('../engine/Input.js').Input} input - 输入管理器
     */
    constructor(canvas, input) {
        this.canvas = canvas;
        this.input = input;
        this.renderer = new Renderer(canvas);
        this.hud = new HUD();
        this.gameOverPanel = new GameOverPanel(() => this.reset());

        this.score = 0;
        this.lives = 3;
        this.isGameOver = false;

        /** @type {Ball} */
        this.ball = null;
        /** @type {Flipper[]} */
        this.flippers = [];
        /** @type {Bumper[]} */
        this.bumpers = [];
        /** @type {Wall[]} */
        this.walls = [];

        this.init();
    }

    /** 初始化弹珠台布局 */
    init() {
        const w = this.canvas.width;
        const h = this.canvas.height;

        this.ball = new Ball(CONFIG.SPAWN_POS.x, CONFIG.SPAWN_POS.y);

        this.flippers = [
            new Flipper(0, 680, CONFIG.FLIPPER_LENGTH, 1),      // 左挡板
            new Flipper(w, 680, CONFIG.FLIPPER_LENGTH, -1)       // 右挡板
        ];

        this.bumpers = [
            new Bumper(120, 200, 30, '#38bdf8'),
            new Bumper(360, 200, 30, '#38bdf8'),
            new Bumper(240, 120, 35, '#f43f5e'),
            new Bumper(120, 400, 25, '#fbbf24'),
            new Bumper(360, 400, 25, '#fbbf24'),
            new Bumper(240, 520, 40, '#f43f5e')
        ];

        this.walls = [
            new Wall(new Vec2(0, h), new Vec2(0, 0)),    // 左墙
            new Wall(new Vec2(0, 0), new Vec2(w, 0)),    // 顶墙
            new Wall(new Vec2(w, 0), new Vec2(w, h))     // 右墙
        ];
    }

    /** 重置游戏 */
    reset() {
        this.score = 0;
        this.lives = 3;
        this.isGameOver = false;
        this.input.setGameOver(false);
        this.gameOverPanel.hide();
        this.hud.update(this.score, this.lives);
        this.init();
    }

    /** 游戏结束 */
    endGame() {
        this.isGameOver = true;
        this.input.setGameOver(true);
        this.gameOverPanel.show(this.score);
    }

    /** 弹射器碰撞得分回调 */
    onBumperHit(points) {
        this.score += points;
        this.hud.update(this.score, this.lives);
    }

    /** 弹珠丢失回调 */
    onBallLost() {
        this.lives--;
        this.hud.update(this.score, this.lives);
        if (this.lives <= 0) {
            this.endGame();
        } else {
            this.ball = new Ball(CONFIG.SPAWN_POS.x, CONFIG.SPAWN_POS.y);
        }
    }

    /** 主循环 - 每帧调用 */
    update() {
        if (this.isGameOver) return;

        const dt = CONFIG.SPEED_SCALE / CONFIG.SUB_STEPS;

        for (let i = 0; i < CONFIG.SUB_STEPS; i++) {
            this.ball.update(dt);
            this.flippers.forEach(f => f.update(dt, f.side === 1 ? this.input.keys.left : this.input.keys.right));
            Physics.resolveCollisions(
                this.ball,
                this.walls,
                this.bumpers,
                this.flippers,
                (pts) => this.onBumperHit(pts),
                () => this.onBallLost(),
                this.canvas.height
            );
        }

        this.renderer.drawFrame(this.ball, this.walls, this.bumpers, this.flippers);
    }
}
