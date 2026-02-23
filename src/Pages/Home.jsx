import React, { useEffect, useState } from "react";
import { fetchTrendingVideos } from "../API/Videos"; 

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadVideos = async () => {
      const data = await fetchTrendingVideos();
      setVideos(data);
      setLoading(false);
    };

    loadVideos();
  }, []);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
  <div className="ml-64 min-h-screen pt-6 bg-[#0F0F0F]"> {/* pushes content right (sidebar width = 16rem) */}
    
    {loading ? (
      <h2 className="text-xl font-semibold">Loading...</h2>
    ) : (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        
        {videos.map((video) => (
          <div
            key={video.id}
            className="cursor-pointer hover:scale-105 transition-transform duration-300 pt-14"
          >
            <img
              src={video.snippet.thumbnails.medium.url}
              alt={video.snippet.title}
              className="w-full rounded-lg"
            />

            <div className="mt-2">
              <h3 className="font-semibold text-sm line-clamp-2 text-white">
                {video.snippet.title}
              </h3>

              <p className="text-gray-500 text-sm">
                {video.snippet.channelTitle}
              </p>

              <p className="text-gray-500 text-sm">
                {video.statistics.viewCount} views
              </p>
            </div>
          </div>
        ))}

      </div>
    )}
  </div>
);
};

export default Home;