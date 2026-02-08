import { CONFIG, DEFAULT_PHYSICS } from './config.js';
import { Input } from './engine/Input.js';
import { GameScene } from './scenes/GameScene.js';

/**
 * 游戏主入口
 * 初始化画布、输入、场景，启动主循环
 */

// 获取 DOM 元素
const canvas = document.getElementById('pinballCanvas');
canvas.width = CONFIG.CANVAS_WIDTH;
canvas.height = CONFIG.CANVAS_HEIGHT;

// 初始化输入管理器
const input = new Input();

// 初始化游戏场景
const gameScene = new GameScene(canvas, input);

// ========== 设置面板同步 ==========
const sliders = {
    gravity: document.getElementById('gravity-slider'),
    speed: document.getElementById('speed-slider'),
    maxVel: document.getElementById('max-vel-slider'),
    flipperPower: document.getElementById('flipper-power-slider'),
    bumperBounce: document.getElementById('bumper-bounce-slider')
};

const displays = {
    gravity: document.getElementById('gravity-val'),
    speed: document.getElementById('speed-val'),
    maxVel: document.getElementById('max-vel-val'),
    flipperPower: document.getElementById('flipper-power-val'),
    bumperBounce: document.getElementById('bumper-bounce-val')
};

function updateSettings() {
    CONFIG.BUMPER_BOUNCE = parseFloat(sliders.bumperBounce.value);
    CONFIG.FLIPPER_POWER = parseFloat(sliders.flipperPower.value);
    CONFIG.GRAVITY = parseFloat(sliders.gravity.value);
    CONFIG.SPEED_SCALE = parseFloat(sliders.speed.value);
    CONFIG.MAX_VELOCITY = parseInt(sliders.maxVel.value);

    displays.bumperBounce.innerText = CONFIG.BUMPER_BOUNCE.toFixed(1);
    displays.flipperPower.innerText = CONFIG.FLIPPER_POWER.toFixed(1);
    displays.gravity.innerText = CONFIG.GRAVITY.toFixed(2);
    displays.speed.innerText = CONFIG.SPEED_SCALE.toFixed(1) + 'x';
    displays.maxVel.innerText = CONFIG.MAX_VELOCITY;
}

Object.values(sliders).forEach(s => s.oninput = updateSettings);

// 重置物理参数（暴露到全局供 HTML 按钮调用）
window.resetPhysics = function () {
    sliders.bumperBounce.value = DEFAULT_PHYSICS.BUMPER_BOUNCE;
    sliders.flipperPower.value = DEFAULT_PHYSICS.FLIPPER_POWER;
    sliders.speed.value = DEFAULT_PHYSICS.SPEED_SCALE;
    sliders.maxVel.value = DEFAULT_PHYSICS.MAX_VELOCITY;
    sliders.gravity.value = DEFAULT_PHYSICS.GRAVITY;
    updateSettings();
};

// ========== 主循环 ==========
function gameLoop() {
    gameScene.update();
    requestAnimationFrame(gameLoop);
}

gameLoop();
