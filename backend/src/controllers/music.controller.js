const musicPostModel = require("../models/post.model");
const { uploadFile } = require('../services/storage.services');
const albumModel = require("../models/album.model");

const musicUpload = async (req, res) => {
        if(req.user.role !== "artist"){
            return res.status(403).json({message:"Forbidden: Only artists can upload music"})
        }
    const { title } = req.body;
    const file = req.file;
    if(!file){
        return res.status(400).json({message:"No file uploaded"})
    }
    const result = await uploadFile(file.buffer.toString('base64')); 
    const newMusic = await musicPostModel.create({
        url:result.url,
        title,
        artist:req.user.id
    })
    res.status(201).json({message:"Music uploaded successfully",newMusic:{
        id:newMusic._id,
        url:newMusic.url,
        title:newMusic.title,
        artist:newMusic.artist
    }})
}

const createAlbum = async (req,res) =>  {
        if(req.user.role !== "artist"){
            return res.status(403).json({message:"Forbidden: Only artists can upload music"})
        }
     const { musics,title } = req.body;
  const albumCreated = await albumModel.create({
    title:title,
    musics:musics,
    artist:req.user.id
  })
  res.status(201).json({message:"Album created successfully", albumCreated})
}

const getAllMusic = async (req,res) => {
    const allMusics = await musicPostModel.find().populate('artist','username').sort({createdAt:-1});
    res.status(200).json({message:"All music fetched successfully",allMusics:allMusics})
}

const getAllAlbums = async (req,res) => {
    const allAlbums = await albumModel.find().populate('artist','username').sort({createdAt:-1});
    res.status(200).json({message:"All albums fetched successfully",allAlbums:allAlbums})
}

const getAlbumById = async (req,res) => {
    const { id } = req.params;
    const album = await albumModel.findById(id).populate('artist','username');
    if(!album){
        return res.status(404).json({message:"Album not found"})
    }
    res.status(200).json({message:"Album fetched successfully",album:album})
}

module.exports = { musicUpload, createAlbum, getAllMusic, getAllAlbums, getAlbumById }