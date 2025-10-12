import axios from "axios";
import { accessToken } from "../controllers/authController.js";

// Get user's currently playing track
export const controlPlayback = async (req, res) => {
  const { action } = req.params;
  const { trackId } = req.body;

  try {
    let url = `https://api.spotify.com/v1/me/player/${action}`;
    const config = {
      method: "PUT",
      url,
      headers: { Authorization: `Bearer ${accessToken}` },
    };

    // Play a specific track if trackId is provided
    if (action === "play" && trackId) {
      config.data = { uris: [`spotify:track:${trackId}`] };
    }

    await axios(config);
    res.json({ status: "success" });
  } catch (error) {
    console.error("Playback control error:", error);
    res.status(500).json({ error: "Playback control failed" });
  }
};
