/**
 * HUD（抬头显示）
 * 管理分数和生命值的界面显示
 */
export class HUD {
    constructor() {
        this.scoreEl = document.getElementById('score');
        this.livesEl = document.getElementById('lives');
    }

    /**
     * 更新显示
     * @param {number} score - 当前分数
     * @param {number} lives - 当前生命值
     */
    update(score, lives) {
        this.scoreEl.innerText = score;
        this.livesEl.innerText = lives;
    }
}
