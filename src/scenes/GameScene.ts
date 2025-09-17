import Phaser from "phaser";

export default class GameScene extends Phaser.Scene {
  private player!: Phaser.Physics.Arcade.Sprite;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private collectibles!: Phaser.Physics.Arcade.Group;
  private score: number = 0;
  private scoreText!: Phaser.GameObjects.Text;

  constructor() {
    super({ key: "GameScene" });
  }

  create() {
    // фон
    this.cameras.main.setBackgroundColor("#87CEEB");

    // игрок (зелёный круг)
    const g = this.add.graphics();
    g.fillStyle(0x00cc66, 1);
    g.fillCircle(24, 24, 22);
    g.generateTexture("playerCircle", 48, 48);
    g.clear();

    this.player = this.physics.add.sprite(400, 300, "playerCircle");
    this.player.setDisplaySize(48, 48);
    this.player.setCollideWorldBounds(true);
    (this.player.body as Phaser.Physics.Arcade.Body).setCircle(22);

    // управление
    this.cursors = this.input.keyboard.createCursorKeys();

    // коллектиблы (красные квадраты)
    g.fillStyle(0xff3333, 1);
    g.fillRect(0, 0, 40, 40);
    g.generateTexture("redSquare", 40, 40);
    g.destroy();

    this.collectibles = this.physics.add.group();
    const margin = 60;
    const maxX = this.cameras.main.width - margin;
    const maxY = this.cameras.main.height - margin;
    for (let i = 0; i < 6; i++) {
      const x = Phaser.Math.Between(margin, maxX);
      const y = Phaser.Math.Between(margin, maxY);
      const item = this.physics.add.sprite(x, y, "redSquare");
      item.setDisplaySize(40, 40);
      item.setImmovable(true);
      this.collectibles.add(item);
    }

    // счётчик
    this.scoreText = this.add.text(this.cameras.main.centerX, 14, "Счёт: 0", {
      font: "22px Arial",
      color: "#ffffff",
      backgroundColor: "rgba(0,0,0,0.35)",
      padding: { x: 8, y: 4 },
    }).setOrigin(0.5, 0);

    // overlap без прилипания
    this.physics.add.overlap(
      this.player,
      this.collectibles,
      (player, item) => {
        item.destroy();
        this.score += 1;
        this.scoreText.setText("Счёт: " + this.score);

        if (this.cache.audio.exists("bleep")) {
          this.sound.play("bleep");
        } else {
          console.warn("Звук bleep не найден в кеше!");
        }
      },
      undefined,
      this
    );

    // кнопка для отладки звука
    const testButton = this.add
      .text(this.cameras.main.centerX, 50, "▶ Play Sound", {
        font: "20px Arial",
        color: "#000000",
        backgroundColor: "#ffff00",
        padding: { x: 10, y: 5 },
      })
      .setOrigin(0.5, 0)
      .setInteractive({ useHandCursor: true });

    testButton.on("pointerdown", () => {
      if (this.cache.audio.exists("bleep")) {
        this.sound.play("bleep");
      } else {
        console.warn("Звук bleep не найден!");
      }
    });
  }

  update() {
    const speed = 220;
    if (!this.cursors) return;

    this.player.setVelocity(0);

    if (this.cursors.left?.isDown) this.player.setVelocityX(-speed);
    else if (this.cursors.right?.isDown) this.player.setVelocityX(speed);

    if (this.cursors.up?.isDown) this.player.setVelocityY(-speed);
    else if (this.cursors.down?.isDown) this.player.setVelocityY(speed);
  }
}
