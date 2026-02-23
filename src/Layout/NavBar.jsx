import React, { useState } from "react";
import { FaSearch, FaMicrophone, FaHome, FaHistory, FaClock, FaThumbsUp, FaDownload } from "react-icons/fa";
import { MdSubscriptions, MdPlaylistPlay, MdVideoLibrary, MdOutlineExplore } from "react-icons/md";
import { Assests } from "../assets/assest";
import { useNavigate } from "react-router-dom";
import { FaGoogle } from "react-icons/fa";
import { IoIosSwitch } from "react-icons/io";
import { PiSignOutFill } from "react-icons/pi";
import { SiYoutubestudio } from "react-icons/si";
import { BiSolidPurchaseTagAlt } from "react-icons/bi";
import { FaDatabase } from "react-icons/fa";
import { FaRegMoon } from "react-icons/fa";
import { IoLanguage } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";

const NavBar = () => {
  const [extend, setExtend] = useState(true);
  const [bar, setBar] = useState(false);
  const navigate = useNavigate();

  function ReturnHome() {
    navigate('/');
  }

  function ToDownloads() {
    navigate("/Downloads");
  }
  
  function ToHistory() {
    navigate('/History');
  }

  function ToShorts() {
    navigate('/Shorts');
  }

  function ToWatchLater() {
    navigate('/Watchlater');
  }

  function ToSubscription() {
    navigate('/Subscription');
  }

  function ToPlaylist() {
    navigate('/Playlist');
  }

  function ToYourVideos() {
    navigate('/YourVideos');
  }

//   function AdminPage() {

//   }
  return (
    <>
      <div className="w-full h-16 bg-[#0F0F0F] flex items-center justify-between px-6 fixed top-0 left-0 z-50">

        <div className="flex items-center gap-6">
          <img
            src={Assests.HamBurger_Icon}
            alt="Menu"
            className="h-12 cursor-pointer p-2 rounded-full hover:bg-[#1C1C1E] transition"
            onClick={() => setExtend(!extend)}
          />

          <img
            src={Assests.YouTube_Icon}
            alt="Logo"
            className="h-12 cursor-pointer"
            onClick={ReturnHome}
          />
        </div>

        <div className="flex items-center w-[500px]">
          <div className="flex items-center w-full bg-[#121212] border border-zinc-700 rounded-full overflow-hidden h-10">
            <input
              type="text"
              placeholder="Search"
              className="flex-1 bg-transparent px-4 text-white placeholder-gray-400 outline-none"
            />
            <button className="bg-[#222222] px-6 h-full flex items-center justify-center border-l border-zinc-700 hover:bg-[#2a2a2a] transition">
              <FaSearch className="text-gray-300" />
            </button>
          </div>

          <button className="ml-3 bg-[#222222] p-3 rounded-full hover:bg-[#2a2a2a] transition">
            <FaMicrophone className="text-white text-sm" />
          </button>
        </div>

        <div className="flex items-center gap-4">
          
          {/* Button to toggle the right side bar */}
          <div
            onClick={() => setBar(!bar)}
            className="w-8 h-8 bg-gray-500 rounded-full cursor-pointer"
          ></div>

        </div>

        {/* <div
        className={`h-full bg-gray-600 text-white w-60 transition-transform duration-300 ${
                bar ? "translate-x-0" : "-translate-x-full"
            }`}
        >
            <div className="p-4 space-y-3">
                <LeftBarItem icon={<FaGoogle />} text='Google Account'/>
                <LeftBarItem icon={<IoIosSwitch />} />
                <div
            // onClick={AdminPage} 
                    className="w-8 h-8 bg-gray-500 rounded-full"></div>
                </div>
            </div> */}

        {/* <div
        className={`fixed top-16 left-0 h-full bg-[#0F0F0F] text-white w-64 transition-transform duration-300 ${
          extend ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-4 space-y-3">

          <SidebarItem icon={<FaHome />} text="Home" active />
          <SidebarItem icon={<MdSubscriptions />} text="Subscriptions" onClick={ToSubscription} />

          <hr className="border-zinc-800 my-3" />

          <h3 className="text-sm text-gray-400 mb-2">You</h3>
          <SidebarItem icon={<FaHistory />} text="History" onClick={ToHistory} />
          <SidebarItem icon={<MdPlaylistPlay />} text="Shorts" onClick={ToShorts} />
          <SidebarItem icon={<FaClock />} text="Watch Later" onClick={ToWatchLater} />
          <SidebarItem icon={<FaThumbsUp />} text="PlayList" onClick={ToPlaylist} />
          <SidebarItem icon={<MdVideoLibrary />} text="Your videos" onClick={ToYourVideos} />
          <SidebarItem icon={<FaDownload />} text="Downloads" onClick={ToDownloads} />

          <hr className="border-zinc-800 my-3" />

          <h3 className="text-sm text-gray-400 mb-2">Explore</h3>
          <SidebarItem icon={<MdOutlineExplore />} text="Explore" />

        </div>
      </div> */}

      </div>

      <div
        className={`fixed top-16 left-0 h-full bg-[#0F0F0F] text-white w-64 transition-transform duration-300 ${
          extend ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-4 space-y-3">

          <SidebarItem icon={<FaHome />} text="Home" active />
          <SidebarItem icon={<MdSubscriptions />} text="Subscriptions" onClick={ToSubscription} />

          <hr className="border-zinc-800 my-3" />

          <h3 className="text-sm text-gray-400 mb-2">You</h3>
          <SidebarItem icon={<FaHistory />} text="History" onClick={ToHistory} />
          <SidebarItem icon={<MdPlaylistPlay />} text="Shorts" onClick={ToShorts} />
          <SidebarItem icon={<FaClock />} text="Watch Later" onClick={ToWatchLater} />
          <SidebarItem icon={<FaThumbsUp />} text="PlayList" onClick={ToPlaylist} />
          <SidebarItem icon={<MdVideoLibrary />} text="Your videos" onClick={ToYourVideos} />
          <SidebarItem icon={<FaDownload />} text="Downloads" onClick={ToDownloads} />

          <hr className="border-zinc-800 my-3" />

          <h3 className="text-sm text-gray-400 mb-2">Explore</h3>
          <SidebarItem icon={<MdOutlineExplore />} text="Explore" />

        </div>
      </div>

      {/* Right side bar - slides in from right when bar is true */}
      <div
        className={`fixed top-16 right-15 h-120 bg-[#282828] rounded-xl shadow-2xl text-white w-60 transition-transform duration-300 ${
          bar ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-4 space-y-3">
          <LeftBarItem icon={<FaGoogle />} text='Google Account' className='text-white '/>
          <LeftBarItem icon={<IoIosSwitch />} text='Switch Account' className='text-white '/>
          <LeftBarItem icon={<PiSignOutFill />} text='Sign Out' className='text-white' />

          <hr  className="bg-gray-400 opacity-30"/>

          <LeftBarItem icon={<SiYoutubestudio />} text='Youtube Studio' className='text-white' />
          <LeftBarItem icon={<BiSolidPurchaseTagAlt />} text='Purchase & Membership' className='text-white' />

          <hr  className="bg-gray-400 opacity-30"/>

          <LeftBarItem icon={<FaDatabase />} text='Your Data In Youtube' className='text-white' />
          <LeftBarItem icon={<FaRegMoon />} text='Apperance' className='text-white' />
          <LeftBarItem icon={<IoLanguage />} text='Display Language' className='text-white' />
          <LeftBarItem icon={<CgProfile />} text='Restrictions' className='text-white' />

          <LeftBarItem />
          {/* <div
          // onClick={AdminPage} 
            className="w-8 h-8 bg-gray-500 rounded-full"></div> */}
        </div>
      </div>
    </>
  );
};

const SidebarItem = ({ icon, text, active, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`flex items-center gap-4 p-2 rounded-lg cursor-pointer hover:bg-[#1C1C1E] transition ${
        active ? "bg-[#1C1C1E]" : ""
      }`}
    >
      <span className="text-xl">{icon}</span>
      <span className="text-sm">{text}</span>
    </div>
  );
};

//  Effect Bar
const LeftBarItem = ({ icon, text, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="flex items-center gap-4 p-2 rounded-lg cursor-pointer hover:bg-gray-700 transition"
    >
      <span className="text-xl">{icon}</span>
      {text && <span className="text-sm">{text}</span>}
    </div>
  );
};

export default NavBar;