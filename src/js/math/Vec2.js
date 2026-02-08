/**
 * 二维向量工具类
 * 用于物理计算中的位置、速度、法线等运算
 */
export class Vec2 {
    constructor(x, y) {
        this.x = x;
        this.y = y;
    }

    /** 向量加法 */
    add(v) {
        return new Vec2(this.x + v.x, this.y + v.y);
    }

    /** 向量减法 */
    sub(v) {
        return new Vec2(this.x - v.x, this.y - v.y);
    }

    /** 标量乘法 */
    mul(s) {
        return new Vec2(this.x * s, this.y * s);
    }

    /** 点积 */
    dot(v) {
        return this.x * v.x + this.y * v.y;
    }

    /** 向量长度（模） */
    mag() {
        return Math.sqrt(this.x * this.x + this.y * this.y);
    }

    /** 归一化（单位向量） */
    normalize() {
        const m = this.mag();
        return m === 0 ? new Vec2(0, 0) : new Vec2(this.x / m, this.y / m);
    }
}
