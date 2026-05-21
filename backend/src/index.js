import dotenv from "dotenv"
import connectDB from "./DB/connectDB.js"
import { app } from "./app.js"

dotenv.config({
    path: "./.env"
})

const port = process.env.PORT || 8000

app.listen(port, () => {
    console.log(`Server running on port ${port}`)
})

connectDB()
    .catch((err) => {
        console.warn("MongoDB connection failed (running in local mock fallback mode):", err.message)
    })