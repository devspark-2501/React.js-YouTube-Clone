// src/api/youtube.js

const API_KEY = "AIzaSyCu_3C6A3xuVtycjOia7WaARE41HXqChds";

const BASE_URL = "https://www.googleapis.com/youtube/v3";

export const fetchTrendingVideos = async () => {
  try {
    const response = await fetch(
      `${BASE_URL}/videos?part=snippet,statistics&chart=mostPopular&regionCode=IN&maxResults=20&key=${API_KEY}`
    );

    const data = await response.json();
    return data.items; // returns array of videos
  } catch (error) {
    console.error("Error fetching trending videos:", error);
  }
};