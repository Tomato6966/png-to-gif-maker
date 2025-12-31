const pngFolderPath = "P:\\Milrato\\Colored Logos\\MainEmojis\\Discord\\UploadAsGif";
const destinationPath = "P:\\Milrato\\Colored Logos\\MainEmojis\\Discord\\UploadAsGif";
const fs = require("fs");
const GIFEncoder = require('gifencoder');
const { createCanvas, loadImage } = require('@napi-rs/canvas')

const files = fs.readdirSync(pngFolderPath).filter(x => x.endsWith(".png") || x.endsWith(".jpg"));

(async () => {
    for(const file of files) {
        const filePath = `${pngFolderPath}/${file}`;
        const destPath = `${destinationPath}/${file.replace(".png", "").replace(".jpg", "")}.gif`;
        const img = await loadImage(filePath)
        const canvas = createCanvas(img.width, img.height)
        const encoder = new GIFEncoder(canvas.width, canvas.height);
        encoder.createReadStream().pipe(fs.createWriteStream(destPath).on("finish", () => console.log(`Finished: ${destPath}`)));
        encoder.start();
        encoder.setRepeat(-1);
        encoder.setDelay(10);
        encoder.setQuality(20);
        encoder.setTransparent("#000000");
        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        encoder.addFrame(ctx);
        encoder.addFrame(ctx);
        encoder.finish();
    }
})();