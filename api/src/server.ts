import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import routes from "./routes"

dotenv.config()

const app = express()

app.use(cors())
app.use(express.json())
app.use("/api", routes)

app.listen(4000, () => {
  console.log("Server running on port 4000")
})