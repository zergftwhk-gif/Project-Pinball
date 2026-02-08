/**
 * 游戏全局配置
 * 包含物理参数、球体属性、挡板属性等默认值
 */
export const CONFIG = {
    // 物理参数
    GRAVITY: 0.10,
    SPEED_SCALE: 0.1,
    MAX_VELOCITY: 6,
    FRICTION: 0.996,
    WALL_BOUNCE: 0.7,

    // 挡板参数
    FLIPPER_POWER: 0.3,
    FLIPPER_LENGTH: 200,
    FLIPPER_WIDTH: 15,
    FLIPPER_SPEED: 0.45,

    // 弹射器参数
    BUMPER_BOUNCE: 0.1,

    // 弹珠参数
    BALL_RADIUS: 11,

    // 模拟精度
    SUB_STEPS: 15,

    // 初始生成位置
    SPAWN_POS: { x: 420, y: 50 },

    // 画布尺寸
    CANVAS_WIDTH: 480,
    CANVAS_HEIGHT: 750
};

/**
 * 物理参数默认值（用于重置）
 */
export const DEFAULT_PHYSICS = {
    GRAVITY: 0.10,
    SPEED_SCALE: 0.1,
    MAX_VELOCITY: 6,
    FLIPPER_POWER: 0.3,
    BUMPER_BOUNCE: 0.1
};
