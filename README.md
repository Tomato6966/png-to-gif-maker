# Png to Gif Maker

It uses napi-rs/canvas and gifencoder to make out of png files a valid gif file, which you can upload to discord servers.
Servers have 50 png emojis and 50 gif emojis for free, so you can have 100 emojis in total without boosts.
But if you want non-animated emojis as gif emojis, you can't just change the extension to .gif, you need at least 2 frames with specific timings. This is what this tool does.
It's very fast, you can change all 50 emojis in a couple seconds.


Make sure to change the source of the pngs and the source where the gifs should be placed in `index.js`:

```
const pngFolderPath = "P:\\Milrato\\Colored Logos\\MainEmojis\\Discord\\UploadAsGif";
const destinationPath = "P:\\Milrato\\Colored Logos\\MainEmojis\\Discord\\UploadAsGif";
```

It works on windows and on linux.
The source and destination folder can be the same.
The png's do not get overridden nor deleted.
The gif's will be (if the share the same name...)
