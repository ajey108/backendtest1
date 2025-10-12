import axios from "axios";
import {
  getClientId,
  getRedirectUri,
  scopes,
  getClientSecret,
} from "../config/spotifyConfig.js";

let accessToken = null;
let refreshToken = null;

export { accessToken, refreshToken };

// Redirect user to Spotify's authorization page
export const login = (req, res) => {
  const authUrl = `https://accounts.spotify.com/authorize?response_type=code&client_id=${getClientId()}&scope=${encodeURIComponent(
    scopes
  )}&redirect_uri=${encodeURIComponent(getRedirectUri())}`;
  console.log("Redirect URL:", authUrl);
  res.redirect(authUrl);
};

//  Spotify callback and exchange code for tokens
export const callback = async (req, res) => {
  console.log("response is from apii", req, res);
  const { code } = req.query;

  try {
    const response = await axios.post(
      "https://accounts.spotify.com/api/token",
      new URLSearchParams({
        grant_type: "authorization_code",
        code,
        redirect_uri: getRedirectUri,
      }),

      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          Authorization:
            "Basic " +
            Buffer.from(`${getClientId}:${getClientSecret}`).toString("base64"),
        },
      }
    );

    accessToken = response.data.access_token;
    refreshToken = response.data.refresh_token;

    res.redirect("/"); // Or to your frontend success page
  } catch (error) {
    console.error("Error during Spotify callback:", error);
    res.status(500).send("Authentication failed");
  }
};
