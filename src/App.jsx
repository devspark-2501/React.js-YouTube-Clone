import React from "react";
import AppRoutes from "./AppRoutes";
import NavBar from "./Layout/NavBar";

const App = () => {
  return (
    <div className="h-screen bg-[#0F0F0F]">
      <NavBar />
      <AppRoutes />
      
    </div>
  )
}

export default App
