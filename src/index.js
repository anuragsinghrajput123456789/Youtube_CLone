import dotenv from "dotenv"
import express from "express"
import connectDB from "./DB/connectDB.js"
import userRoutes from "./routes/user.routes.js"

dotenv.config({
    path: "./.env"
})

const app = express()
const port = process.env.PORT || 8000

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use("/api/v1/users", userRoutes)

connectDB()
    .then(() => {
        app.listen(port, () => {
            console.log(`Server running on port ${port}`)
        })
    })
    .catch((err) => {
        console.log("MongoDB connection failed", err)
    })