/**
 * 游戏结束弹窗
 * 显示最终分数和重新开始按钮
 */
export class GameOverPanel {
    /**
     * @param {Function} onRestart - 重新开始回调函数
     */
    constructor(onRestart) {
        this.overlay = document.getElementById('game-over');
        this.finalScoreEl = document.getElementById('final-score');
        this.restartButton = document.getElementById('restartButton');

        // 绑定重新开始按钮
        this.restartButton.addEventListener('click', (e) => {
            e.stopPropagation();
            onRestart();
        });
        this.restartButton.addEventListener('touchstart', (e) => {
            e.stopPropagation();
            onRestart();
        });
    }

    /**
     * 显示游戏结束弹窗
     * @param {number} score - 最终分数
     */
    show(score) {
        this.finalScoreEl.innerText = score;
        this.overlay.style.display = 'flex';
    }

    /** 隐藏游戏结束弹窗 */
    hide() {
        this.overlay.style.display = 'none';
    }
}
