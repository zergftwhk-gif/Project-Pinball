/**
 * 输入管理器
 * 统一处理键盘和触屏输入
 */
export class Input {
    constructor() {
        this.keys = { left: false, right: false };
        this._leftTouchId = null;
        this._rightTouchId = null;
        this._isGameOver = false;

        this._bindKeyboard();
        this._bindTouch();
    }

    /** 设置游戏结束状态（影响触摸事件处理） */
    setGameOver(value) {
        this._isGameOver = value;
    }

    /** 绑定键盘事件 */
    _bindKeyboard() {
        window.addEventListener('keydown', (e) => {
            if (['ArrowLeft', 'a', 'A'].includes(e.key)) this.keys.left = true;
            if (['ArrowRight', 'd', 'D'].includes(e.key)) this.keys.right = true;
        });
        window.addEventListener('keyup', (e) => {
            if (['ArrowLeft', 'a', 'A'].includes(e.key)) this.keys.left = false;
            if (['ArrowRight', 'd', 'D'].includes(e.key)) this.keys.right = false;
        });
    }

    /** 绑定触摸事件 */
    _bindTouch() {
        const handler = (e) => this._handleTouch(e);
        window.addEventListener('touchstart', handler, { passive: false });
        window.addEventListener('touchend', handler, { passive: false });
        window.addEventListener('touchcancel', handler, { passive: false });
    }

    /**
     * 处理触摸事件
     * 屏幕左半区控制左挡板，右半区控制右挡板
     */
    _handleTouch(e) {
        // 按钮区域不拦截
        if (e.target.tagName === 'BUTTON' || e.target.closest('button')) {
            return;
        }

        if (!this._isGameOver) e.preventDefault();

        const w = window.innerWidth;
        for (let i = 0; i < e.changedTouches.length; i++) {
            const t = e.changedTouches[i];
            if (e.type === 'touchstart') {
                if (t.clientX < w / 2) {
                    this.keys.left = true;
                    this._leftTouchId = t.identifier;
                } else {
                    this.keys.right = true;
                    this._rightTouchId = t.identifier;
                }
            } else if (e.type === 'touchend' || e.type === 'touchcancel') {
                if (t.identifier === this._leftTouchId) {
                    this.keys.left = false;
                    this._leftTouchId = null;
                }
                if (t.identifier === this._rightTouchId) {
                    this.keys.right = false;
                    this._rightTouchId = null;
                }
            }
        }
    }
}
