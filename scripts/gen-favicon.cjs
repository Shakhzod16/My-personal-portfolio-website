/* One-off: generates src/app/favicon.ico (32×32, dark bg, white "SQ"). Run: node scripts/gen-favicon.cjs */
const fs = require("fs");
const path = require("path");
const Jimp = require("jimp");

function pngToIco(png) {
  const headerSize = 22;
  const offset = headerSize;
  const bytesInRes = png.length;
  const buf = Buffer.alloc(headerSize + bytesInRes);
  buf.writeUInt16LE(0, 0);
  buf.writeUInt16LE(1, 2);
  buf.writeUInt16LE(1, 4);
  buf.writeUInt8(32, 6);
  buf.writeUInt8(32, 7);
  buf.writeUInt8(0, 8);
  buf.writeUInt8(0, 9);
  buf.writeUInt16LE(1, 10);
  buf.writeUInt16LE(32, 12);
  buf.writeUInt32LE(bytesInRes, 14);
  buf.writeUInt32LE(offset, 18);
  png.copy(buf, offset);
  return buf;
}

const out = path.join(__dirname, "..", "src", "app", "favicon.ico");

/* Jimp expects 0xRRGGBBAA */
new Jimp(32, 32, 0x0a0a0aff, (err, img) => {
  if (err) throw err;
  Jimp.loadFont(Jimp.FONT_SANS_8_WHITE)
    .then((font) => {
      img.print(font, 4, 10, "SQ");
      img.getBuffer(Jimp.MIME_PNG, (e2, png) => {
        if (e2) throw e2;
        const ico = pngToIco(png);
        fs.writeFileSync(out, ico);
        // eslint-disable-next-line no-console -- build script
        console.log("Written", out, "png", png.length, "bytes, ico", ico.length, "bytes");
      });
    })
    .catch((e) => {
      throw e;
    });
});
