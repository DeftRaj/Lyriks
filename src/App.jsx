import { useSelector } from 'react-redux';
import { Route, Routes } from 'react-router-dom';
import { useState } from "react";

import { Searchbar, Sidebar, MusicPlayer, TopPlay, Header, MobileMenuButton } from './components';
import { ArtistDetails, TopArtists, Discover, Search, SongDetails, TopCharts } from './pages';

const App = () => {
  const { activeSong } = useSelector((state) => state.player);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  return (
    <div className="relative flex min-h-screen">
      <Sidebar
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
      />
      <div className="flex-1 flex flex-col bg-gradient-to-br from-black to-[#121286]">
        <Header>
            <MobileMenuButton
              mobileMenuOpen={mobileMenuOpen}
              setMobileMenuOpen={setMobileMenuOpen}
            />
        </Header>
        {/* <div className="sticky top-0 z-30 h-[72px] flex items-center bg-gradient-to-br
          from-black to-[#121276] shrink-0">
            <Searchbar />
        </div> */}
        

        <div className="px-6 pt-[8px] h-screen overflow-y-auto hide-scrollbar flex xl:flex-row flex-col">
          <div className="flex-1 h-fit pb-40">
            <Routes>
              <Route path="/" element={<Discover />} />
              <Route path="/top-artists" element={<TopArtists />} />
              <Route path="/top-charts" element={<TopCharts />} />
              <Route path="/artists/:id" element={<ArtistDetails />} />
              <Route path="/songs/:songid" element={<SongDetails />} />
              <Route path="/search" element={<Search />} />
              <Route path="/search/:searchTerm" element={<Search />} />
            </Routes>
          </div>
          <div className={`xl:sticky relative top-0 h-fit order-first xl:order-none
            xl:max-h-[calc(100vh_-_80px)] xl:overflow-y-auto hide-scrollbar
            ${activeSong?.title ? "xl:pb-32" : ""}`}>
            <TopPlay />
          </div>
        </div>
      </div>

      {activeSong?.title && (
        <div className="fixed h-28 bottom-0 left-0 right-0 flex animate-slideup bg-gradient-to-br from-white/10 to-[#2a2a80] backdrop-blur-lg rounded-t-3xl z-30">
          <MusicPlayer />
        </div>
      )}
    </div>
  );
};

export default App;
