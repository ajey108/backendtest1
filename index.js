import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import tracksRoutes from "./routes/tracksRoutes.js";
import playbackRoutes from "./routes/playbackRoutes.js";

dotenv.config();
const app = express();

// Middleware
app.use(
  cors({
    origin: "*",
    credentials: true,
  })
);
app.use(express.json());

//Root endpoint
app.get("/", (req, res) => {
  res.send("Api is live...");
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/tracks", tracksRoutes);
app.use("/api/playback", playbackRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(` app listening on port ${PORT}`);
  console.log("Client ID:", process.env.SPOTIFY_CLIENT_ID);
  console.log("Redirect URI:", process.env.SPOTIFY_REDIRECT_URI);
});
