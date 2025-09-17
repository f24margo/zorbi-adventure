import Phaser from "phaser";

// Загружаем ресурсы правильно через import.meta.url
const playerImg = new URL("../assets/player.png", import.meta.url).href;
const collectibleImg = new URL("../assets/collectible.png", import.meta.url).href;
const backgroundImg = new URL("../assets/background.png", import.meta.url).href;

const bleepMp3 = new URL("../assets/sounds/game/bleep.mp3", import.meta.url).href;
const bleepOgg = new URL("../assets/sounds/game/bleep.ogg", import.meta.url).href;
const bleepWav = new URL("../assets/sounds/game/bleep.wav", import.meta.url).href;

export default class PreloadScene extends Phaser.Scene {
    constructor() {
        super("PreloadScene");
    }

    preload() {
        // Картинки
        this.load.image("player", playerImg);
        this.load.image("collectible", collectibleImg);
        this.load.image("background", backgroundImg);

        // Звуки (в нескольких форматах для разных браузеров)
        this.load.audio("bleep", [bleepMp3, bleepOgg, bleepWav]);

        // Логирование процесса загрузки
        this.load.on("filecomplete", (key: string) => {
            console.log("Loaded:", key);
        });

        this.load.on("loaderror", (file: any) => {
            console.error("Failed to load:", file.key, file.url);
        });
    }

    create() {
        this.scene.start("GameScene");
    }
}
