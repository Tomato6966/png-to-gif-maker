const replaceColor = require('replace-color')
// directory of all .png / .jpg
const sourcePath = 'D:\\Milrato\\Milrato_Logos_colors\\All_Icons2\\Main\\';
// destination directory of all .png / .jpg
const destinationPath = 'D:\\Milrato\\Milrato_Logos_colors\\All_Icons2\\test\\';
// all colors to replace
const replaceColors = [
    {
        target: "#e87e97", replace: '#7facd6'
    },
    {
        target:'#c42154', replace:'#33539e'
    }
];

(async () => {
    const fs = require("fs")
    for(const imgName of fs.readdirSync(sourcePath).filter(x => x.endsWith(".png") || x.endsWith(".jpg"))){
        const formattedFunctionDatas = replaceColors.map((x,i) => {
            const o = {
                target: x.target,
                replace: x.replace,
                src: `${sourcePath}\\${imgName}`,
                dest: `${destinationPath}\\${imgName}`
            }
            if(i > 0) o.src = o.dest;
            return o;
        });
        for(const data of formattedFunctionDatas) {
            await replace(data.target, data.replace, data.src, data.dest)
            await new Promise(r => setTimeout(() => r(2), 1000))
        }
        console.log("FINISHED with: ", imgName);
    }
})();
async function replace(target, replace, src, dest) {
    return new Promise(async r => {
        const jimpObject = await replaceColor({
            image: src,
            colors: {
              type: 'hex',
              targetColor: target,
              replaceColor: replace
            },
            deltaE: 15
        })
        jimpObject.write(dest, async (err) => {
            if (err) {
                console.log(err)
                return r(false);
            }
            return r(true);
        })
    })
} 