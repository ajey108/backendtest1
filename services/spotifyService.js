import axios from "axios";
import { accessToken } from "../controllers/authController";

export const spotifyApi = axios.create({
  baseURL: "https://api.spotify.com/v1",
  headers: { Authorization: `Bearer ${accessToken}` },
});
