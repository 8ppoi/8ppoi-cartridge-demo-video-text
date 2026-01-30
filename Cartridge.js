import { misakiGothic } from "../../../../static/assets/fonts/misakiGothic.js";

export class Cartridge {
  static onReset({ screens }) {
    const font = misakiGothic;
    screens[0].setViewBox(0, 0, 320, 240);
    screens[0].addText(
      Object.keys(font).map((key) => String.fromCharCode(parseInt(key)))
        .join("").match(/.{1,32}/g).join("\n"),
    );
  }

  static onFrame() {
  }
}
