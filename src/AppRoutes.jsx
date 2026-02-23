import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Downloads from "./Pages/Downloads";
import Playlist from "./Pages/Playlist";
import Shorts from "./Pages/Shorts";
import Subscription from "./Pages/Subscription";
import WatchLater from "./Pages/WatchLater";
import YourVideos from "./Pages/YourVideos";
import History from "./Pages/History";
import Error404 from "./Other/Error404";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Downloads" element={<Downloads />} />
      <Route path="/History" element={<History />} />
      <Route path="/Playlist" element={<Playlist />} />
      <Route path="/Shorts" element={<Shorts />} />
      <Route path="/Subscription" element={<Subscription />} />
      <Route path="/Watchlater" element={<WatchLater />} />
      <Route path="/YourVideos" element={<YourVideos />} />
      <Route path="*" element={<Error404 />} />
    </Routes>
  );
};

export default AppRoutes;