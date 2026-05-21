import { asyncHandler } from "../utils/asyncHandler.js"
import { ApiError } from "../utils/ApiError.js"
import { Video } from "../models/video.model.js"
import { User } from "../models/user.model.js"
import { ApiResponse } from "../utils/ApiResponse.js"
import { uploadOnCloudinary } from "../utils/cloudinary.js"
import mongoose from "mongoose"

// Seeding dataset
const mockVideosSeed = [
  {
    id: "jfKfPfyJRdk",
    title: "lofi hip hop radio 📚 beats to relax/study to",
    description: "Welcome to Lofi Girl, the home of lo-fi hip hop. Kick back and study, work, or relax to the smoothest chillhop and bedroom beats. 🎧\n\nTracklist available in the live player. Updated daily with fresh, cozy melodies.\n\n#lofi #chill #studybeats #lofigirl",
    duration: 0, // 0 for live
    views: 142000000,
    category: "Lo-Fi",
    channelName: "Lofi Girl",
    avatarBg: "#ff7e9e"
  },
  {
    id: "UvkgryJM56g",
    title: "Apple Vision Pro Review: The Guided Tour!",
    description: "Apple Vision Pro is finally here, and it is a fascinating piece of technology. In this in-depth review, we explore the hardware, visionOS, hand and eye tracking, spatial computing, and whether this $3,500 headset is the future of personal computing.\n\n#AppleVisionPro #VisionPro #SpatialComputing #MKBHD",
    duration: 1774,
    views: 8700000,
    category: "Tech",
    channelName: "Marques Brownlee",
    avatarBg: "#ff0000"
  },
  {
    id: "4xDzrJKXOOY",
    title: "SYNTHWAVE / RETROWAVE MIX - 1 Hour Retro Drive Beats",
    description: "Get ready for a nostalgic trip down memory lane with the ultimate Synthwave and Retrowave mix. Perfect for night drives, coding sessions, or gaming under neon lights. 🌌🚙\n\n#synthwave #retrowave #outrun #cyberpunk",
    duration: 3735,
    views: 3400000,
    category: "Music",
    channelName: "Neon Horizon",
    avatarBg: "#8b5cf6"
  },
  {
    id: "W6NZfCO5SIk",
    title: "JavaScript Tutorial for Beginners: Learn JavaScript in 1 Hour",
    description: "Learn JavaScript in 1 Hour! This JavaScript tutorial for beginners teaches you the fundamentals of JavaScript. It is the perfect starting point if you want to learn React, Node, or full stack development.\n\n#JavaScript #WebDevelopment #Programming #LearnToCode",
    duration: 3600,
    views: 12000000,
    category: "Coding",
    channelName: "Programming with Mosh",
    avatarBg: "#2e2e2e"
  },
  {
    id: "nA91V1Z1aN4",
    title: "Cozy Rainy Night in a Mountain Cabin - Relaxing Rain & Thunder",
    description: "Relaxing rain sounds and distant thunder from a cozy mountain cabin. Escape the stress of the day with nature sounds designed to help you relax, study, sleep, or meditate.\n\n#cozy #rain #thunderstorm #relaxing",
    duration: 10800,
    views: 22000000,
    category: "Aesthetics",
    channelName: "Cozy Escapes",
    avatarBg: "#8e6c7c"
  },
  {
    id: "dtp6b76pMak",
    title: "Building the Ultimate Dream Desk Setup (2026 Edition)",
    description: "It is time for an upgrade. In this video, we rebuild the desk setup from the ground up. Custom smart lights, dynamic OLED panel arrays, custom mechanical keyboards, premium audio systems, and the ultimate cable management system.\n\n#desksetup #workspace #techreview #minimalist",
    duration: 1100,
    views: 1800000,
    category: "Tech",
    channelName: "Setup Wars",
    avatarBg: "#ff00ff"
  },
  {
    id: "5qap5aO4i9A",
    title: "Lofi Beats for Gaming 🎮 Smooth Gaming Music Mix",
    description: "Level up your gaming sessions with the best lofi beats. Perfect backgrounds for chill exploration, sandbox build runs, or late-night matches.\n\n#gamingmusic #lofigaming #chillhop #gamingbeats",
    duration: 9010,
    views: 5100000,
    category: "Lo-Fi",
    channelName: "Chillhop Music",
    avatarBg: "#ffe3e3"
  },
  {
    id: "q76bMs-NwRk",
    title: "10 Hours of Starship Engine Ambient Deep Space Sounds",
    description: "Step aboard the starship. Immersive 10-hour deep space engine white noise, designed for sleeping, deep study, or blocking out active noise.\n\n#starship #spaceambient #enginehum #cosmicrelaxation",
    duration: 36000,
    views: 9200000,
    category: "Aesthetics",
    channelName: "Deep Space Ambient",
    avatarBg: "#0c0824"
  }
]

// Auto-seeder function
const seedDatabase = async () => {
  try {
    // 1. Find if a default user exists, if not create one
    let seedUser = await User.findOne({ username: "auratubeseeder" })
    if (!seedUser) {
      seedUser = await User.create({
        username: "auratubeseeder",
        email: "seeder@auratube.com",
        fullname: "AuraTube Seeder",
        password: "SeederPassword123!", // Dummy password
        avatar: "https://img.youtube.com/vi/jfKfPfyJRdk/hqdefault.jpg",
        coverImage: "https://img.youtube.com/vi/4xDzrJKXOOY/hqdefault.jpg"
      })
      console.log("Database Auto-Seeding: Default user created.")
    }

    // 2. Prepare and insert videos
    const videosToSeed = mockVideosSeed.map(v => ({
      videoFile: v.id, // Stores the Youtube ID
      thumbnail: `https://img.youtube.com/vi/${v.id}/maxresdefault.jpg`,
      title: v.title,
      description: v.description,
      duration: v.duration,
      views: v.views,
      isPublished: true,
      category: v.category,
      owner: seedUser._id
    }))

    await Video.insertMany(videosToSeed)
    console.log("Database Auto-Seeding: mock videos successfully inserted!")
  } catch (error) {
    console.error("Auto-seeding failed:", error.message)
  }
}

// Controller functions
const getAllVideos = asyncHandler(async (req, res) => {
  const { query, category } = req.query

  let filter = {}
  
  if (category && category !== "All") {
    filter.category = category
  }

  if (query) {
    filter.$or = [
      { title: { $regex: query, $options: "i" } },
      { description: { $regex: query, $options: "i" } },
      { category: { $regex: query, $options: "i" } }
    ]
  }

  // Check if any videos exist, if not auto-seed
  let videoCount = await Video.countDocuments()
  if (videoCount === 0) {
    console.log("Database is empty. Triggering Auto-Seeding...")
    await seedDatabase()
  }

  // Fetch videos and populate owner details
  const videos = await Video.find(filter)
    .populate("owner", "fullname username avatar coverImage")
    .sort({ createdAt: -1 })

  return res.status(200).json(
    new ApiResponse(200, videos, "Videos fetched successfully")
  )
})

const getVideoById = asyncHandler(async (req, res) => {
  const { videoId } = req.params

  if (!videoId) {
    throw new ApiError(400, "Video ID is required")
  }

  let video
  
  // Robust check: if it is a valid MongoDB ObjectID, check by ID
  if (mongoose.Types.ObjectId.isValid(videoId)) {
    video = await Video.findById(videoId).populate("owner", "fullname username avatar coverImage")
  }

  // Fallback check: if not found or not ObjectID, search by videoFile (Youtube ID)
  if (!video) {
    video = await Video.findOne({ videoFile: videoId }).populate("owner", "fullname username avatar coverImage")
  }

  if (!video) {
    throw new ApiError(404, "Video not found")
  }

  // Increment views
  video.views += 1
  await video.save({ validateBeforeSave: false })

  return res.status(200).json(
    new ApiResponse(200, video, "Video fetched successfully")
  )
})

const publishVideo = asyncHandler(async (req, res) => {
  const { title, description, category, videoFile, thumbnail, duration } = req.body

  if ([title, description, category].some(f => !f || f.trim() === "")) {
    throw new ApiError(400, "Title, description and category are required")
  }

  // Support file uploads via Multer if present, otherwise fallback to URL text parameter inputs
  let finalVideoFile = videoFile
  let finalThumbnail = thumbnail

  const videoLocalPath = req.files?.videoFile?.[0]?.path
  const thumbnailLocalPath = req.files?.thumbnail?.[0]?.path

  if (videoLocalPath) {
    const uploadedVideo = await uploadOnCloudinary(videoLocalPath)
    finalVideoFile = uploadedVideo?.url || ""
  }

  if (thumbnailLocalPath) {
    const uploadedThumbnail = await uploadOnCloudinary(thumbnailLocalPath)
    finalThumbnail = uploadedThumbnail?.url || ""
  }

  if (!finalVideoFile) {
    throw new ApiError(400, "Video file or YouTube ID is required")
  }

  if (!finalThumbnail) {
    // If YouTube ID is provided, automatically fetch its high-res thumbnail
    if (finalVideoFile.length === 11) {
      finalThumbnail = `https://img.youtube.com/vi/${finalVideoFile}/maxresdefault.jpg`
    } else {
      throw new ApiError(400, "Thumbnail image is required")
    }
  }

  const newVideo = await Video.create({
    videoFile: finalVideoFile,
    thumbnail: finalThumbnail,
    title,
    description,
    duration: Number(duration) || 120, // default 2 minutes if not provided
    category: category || "Other",
    isPublished: true,
    owner: req.user._id
  })

  const createdVideo = await Video.findById(newVideo._id).populate("owner", "fullname username avatar")

  return res.status(201).json(
    new ApiResponse(201, createdVideo, "Video published successfully")
  )
})

const deleteVideo = asyncHandler(async (req, res) => {
  const { videoId } = req.params

  if (!mongoose.Types.ObjectId.isValid(videoId)) {
    throw new ApiError(400, "Invalid Video ID")
  }

  const video = await Video.findById(videoId)

  if (!video) {
    throw new ApiError(404, "Video not found")
  }

  // Ensure only the owner can delete
  if (video.owner.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "You do not have permission to delete this video")
  }

  await Video.findByIdAndDelete(videoId)

  return res.status(200).json(
    new ApiResponse(200, {}, "Video deleted successfully")
  )
})

const addComment = asyncHandler(async (req, res) => {
  const { videoId } = req.params
  const { text } = req.body

  if (!text || text.trim() === "") {
    throw new ApiError(400, "Comment text is required")
  }

  let video
  if (mongoose.Types.ObjectId.isValid(videoId)) {
    video = await Video.findById(videoId)
  }
  if (!video) {
    video = await Video.findOne({ videoFile: videoId })
  }

  if (!video) {
    throw new ApiError(404, "Video not found")
  }

  const newComment = {
    author: req.user?.fullname || "Anonymous User",
    avatar: req.user?.username ? req.user.username.substring(0, 2).toUpperCase() : "AU",
    avatarBg: "var(--accent)",
    text,
    likes: 0,
    publishedAt: new Date()
  }

  video.comments.push(newComment)
  await video.save({ validateBeforeSave: false })

  return res.status(201).json(
    new ApiResponse(201, newComment, "Comment added successfully")
  )
})

export {
  getAllVideos,
  getVideoById,
  publishVideo,
  deleteVideo,
  addComment
}
