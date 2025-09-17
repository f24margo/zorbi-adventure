import React, { useEffect } from "react";
import Phaser from "phaser";
import PreloadScene from "../scenes/PreloadScene";
import GameScene from "../scenes/GameScene";
import LevelCompleteScene from "../scenes/LevelCompleteScene";

const GameWrapper: React.FC = () => {
  useEffect(() => {
    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      width: 800,
      height: 600,
      physics: {
        default: "arcade",
        arcade: { debug: true },
      },
      scene: [PreloadScene, GameScene, LevelCompleteScene],
      parent: "game-container",
      backgroundColor: "#87CEEB",
    };

    const game = new Phaser.Game(config);
    return () => {
      game.destroy(true);
    };
  }, []);

  return <div id="game-container" style={{ width: "800px", height: "600px" }} />;
};

export default GameWrapper;
