// spotifyConfig.js
export const getClientId = () => process.env.SPOTIFY_CLIENT_ID;
export const getClientSecret = () => process.env.SPOTIFY_CLIENT_SECRET;
export const getRedirectUri = () => process.env.SPOTIFY_REDIRECT_URI;
export const scopes =
  "user-top-read user-read-currently-playing user-modify-playback-state";
