/**
 * 渲染管线
 * 负责画布清空、背景网格绘制以及所有游戏对象的绘制调用
 */
export class Renderer {
    /**
     * @param {HTMLCanvasElement} canvas - 画布元素
     */
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
    }

    /** 清空画布 */
    clear() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    /** 绘制背景网格 */
    drawGrid() {
        this.ctx.strokeStyle = '#0f172a';
        this.ctx.lineWidth = 1;
        for (let i = 0; i <= this.canvas.width; i += 40) {
            this.ctx.beginPath();
            this.ctx.moveTo(i, 0);
            this.ctx.lineTo(i, this.canvas.height);
            this.ctx.stroke();
        }
    }

    /**
     * 绘制整个游戏画面
     * @param {Ball} ball - 弹珠
     * @param {Wall[]} walls - 墙壁列表
     * @param {Bumper[]} bumpers - 弹射器列表
     * @param {Flipper[]} flippers - 挡板列表
     */
    drawFrame(ball, walls, bumpers, flippers) {
        this.clear();
        this.drawGrid();
        walls.forEach(w => w.draw(this.ctx));
        bumpers.forEach(b => b.draw(this.ctx));
        flippers.forEach(f => f.draw(this.ctx));
        ball.draw(this.ctx);
    }
}
