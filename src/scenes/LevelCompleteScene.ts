import Phaser from "phaser";

export default class LevelCompleteScene extends Phaser.Scene {
    private finalScore: number = 0;

    constructor() {
        super({ key: "LevelCompleteScene" });
    }

    init(data: { score: number }) {
        this.finalScore = data.score;
    }

    create() {
        this.add.text(400, 200, "Level Complete!", {
            font: "48px Arial",
            color: "#00ff00"
        }).setOrigin(0.5);

        this.add.text(400, 300, `Your Score: ${this.finalScore}`, {
            font: "32px Arial",
            color: "#ffffff"
        }).setOrigin(0.5);

        const restartText = this.add.text(400, 400, "Press SPACE to Restart", {
            font: "24px Arial",
            color: "#ffff00"
        }).setOrigin(0.5);

        this.input.keyboard.once("keydown-SPACE", () => {
            this.scene.start("GameScene");
        });
    }
}
