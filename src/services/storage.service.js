const { ImageKit } = require("@imagekit/nodejs");

const ImageKitClient = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

async function uploadFile(file) {
    const result = await ImageKitClient.files.upload({
        file: file,
        fileName: "music_" + Date.now(),
        folder: "spotify-clone/music",
    });

    return {
        uri: result.url,
    };
}

module.exports = {
    uploadFile,
};