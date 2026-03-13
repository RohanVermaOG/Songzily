const router = require("express").Router();
const musicController = require('../controllers/music.controller');
const musicAuth = require('../middleware/music.auth');
const multer = require('multer');
const upload = multer({
    storage:multer.memoryStorage()
})

router.post("/create-music",musicAuth,upload.single('music'),musicController.musicUpload);
router.post("/create-album",musicAuth,musicController.createAlbum);
router.get("/get-music",musicController.getAllMusic);
router.get("/get-albums",musicController.getAllAlbums);

module.exports=router;