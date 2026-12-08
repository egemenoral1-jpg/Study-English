/**
 * Uygulama simgelerini (PNG) üretir: yeşil zemin üzerinde beyaz "EN" yazısı.
 * Harici paket gerekmez; PNG elle kodlanır (zlib Node ile birlikte gelir).
 *
 *   node scripts/make-icons.mjs   →  public/icons/*.png
 *
 * Zemin tam kare (maskable): telefon simgeyi daire/yuvarlak kare kırpsa da yazı güvenli alanda kalır.
 */
import { deflateSync } from "node:zlib";
import { mkdirSync, writeFileSync } from "node:fs";

const BG = [0x20, 0x7a, 0x70]; // accent-600
const FG = [0xff, 0xff, 0xff];

// 5×7 piksellik blok harfler
const GLYPHS = {
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
  N: ["10001", "11001", "10101", "10011", "10001", "10001", "10001"],
};

function crc32(buf) {
  let c,
    crc = 0xffffffff;
  for (let n = 0; n < buf.length; n++) {
    c = (crc ^ buf[n]) & 0xff;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    crc = (crc >>> 8) ^ c;
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}

function png(size) {
  const px = Buffer.alloc(size * size * 3);
  const set = (x, y, [r, g, b]) => {
    const i = (y * size + x) * 3;
    px[i] = r;
    px[i + 1] = g;
    px[i + 2] = b;
  };
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) set(x, y, BG);

  // "EN": 2 harf × 5 sütun + 1 boşluk = 11 sütun, 7 satır; genişlik simgenin ~%50'si (güvenli alan içinde)
  const cell = Math.floor((size * 0.5) / 11);
  const w = cell * 11;
  const h = cell * 7;
  const ox = Math.floor((size - w) / 2);
  const oy = Math.floor((size - h) / 2);
  ["E", "N"].forEach((ch, gi) => {
    GLYPHS[ch].forEach((row, ry) => {
      [...row].forEach((bit, rx) => {
        if (bit !== "1") return;
        const x0 = ox + (gi * 6 + rx) * cell;
        const y0 = oy + ry * cell;
        for (let y = y0; y < y0 + cell; y++) for (let x = x0; x < x0 + cell; x++) set(x, y, FG);
      });
    });
  });

  // Her satırın başına filtre baytı (0 = yok)
  const raw = Buffer.alloc((size * 3 + 1) * size);
  for (let y = 0; y < size; y++) px.copy(raw, y * (size * 3 + 1) + 1, y * size * 3, (y + 1) * size * 3);

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit derinliği
  ihdr[9] = 2; // RGB
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

mkdirSync("public/icons", { recursive: true });
for (const [name, size] of [
  ["icon-192.png", 192],
  ["icon-512.png", 512],
  ["apple-touch-icon.png", 180],
  ["favicon-32.png", 32],
]) {
  writeFileSync(`public/icons/${name}`, png(size));
  console.log("public/icons/" + name);
}
