import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode } from 'swiper';
import { adaptAudiusSong } from "../utils/audiusAdapter";
import { defaultCover, profilePicture } from '../assets';

import PlayPause from './PlayPause';
import { playPause, setActiveSong } from '../redux/features/playerSlice';
import { useGetTopChartsQuery } from '../redux/services/shazamCore';

import 'swiper/css';
import 'swiper/css/free-mode';

const TopChartCard = ({ song, i, isPlaying, activeSong, handlePauseClick, handlePlayClick }) => (
  <div className="w-full flex flex-row items-center hover:bg-[#4c426e] py-1.5 px-3 rounded-lg cursor-pointer">
    <h3 className="text-white text-sm font-bold mr-2.5">{i + 1}</h3>
    <div className="flex-1 flex flex-row justify-between items-center min-w-0">
      <img
        src={song?.images?.coverart}
        onError={(e) => {
          e.target.src = defaultCover;
        }}
        className="w-12 h-12 rounded-lg object-cover shrink-0"
        alt={song?.title}
      />
      <div className="flex-1 flex flex-col justify-center mx-3 min-w-0">
        <Link to={`/songs/${song?.key}`}>
          <p className="text-sm font-bold text-white truncate">{song?.title}</p>
        </Link>
        <Link to={`/artists/${song?.artists?.[0]?.id}`}>
          <p className="text-xs text-gray-300 mt-0.5 truncate">{song?.subtitle}</p>
        </Link>
      </div>
    </div>
    <div className="shrink-0 ml-2">
      <PlayPause
        isPlaying={isPlaying}
        activeSong={activeSong}
        handlePause={handlePauseClick}
        handlePlay={handlePlayClick}
        song={song}
        size={26}
      />
    </div>
  </div>
);

const TopPlay = () => {
  const dispatch = useDispatch();
  const { activeSong, isPlaying } = useSelector((state) => state.player);
  const { data } = useGetTopChartsQuery();
  const divRef = useRef(null);

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }, []);

  const songs = data?.data?.map(adaptAudiusSong);
  const topPlays = songs?.slice(0, 5);

  const handlePauseClick = () => {
    dispatch(playPause(false));
  };

  const handlePlayClick = (song, i) => {
    dispatch(setActiveSong({ song, data, i }));
    dispatch(playPause(true));
  };

  return (
    <div
      ref={divRef}
      className="xl:ml-5 ml-0 xl:mb-0 mb-6 flex-1 xl:max-w-[350px] max-w-full flex flex-col xl:h-full xl:justify-between xl:pb-4"
    >
      <div className="w-full flex flex-col xl:flex-1">
        <div className="flex flex-row justify-between items-center">
          <h2 className="text-white font-bold text-xl">Top Charts</h2>
          <Link to="/top-charts">
            <p className="text-gray-300 text-sm cursor-pointer">See more</p>
          </Link>
        </div>
        <div className="mt-2.5 flex flex-col gap-0.5 xl:flex-1 xl:justify-evenly">
          {topPlays?.map((song, i) => (
            <TopChartCard
              key={song.key}
              song={song}
              i={i}
              isPlaying={isPlaying}
              activeSong={activeSong}
              handlePauseClick={handlePauseClick}
              handlePlayClick={() => handlePlayClick(song, i)}
            />
          ))}
        </div>
      </div>

      <div className="w-full flex flex-col mt-4 xl:mt-3">
        <div className="flex flex-row justify-between items-center">
          <h2 className="text-white font-bold text-xl">Top Artists</h2>
          <Link to="/top-artists">
            <p className="text-gray-300 text-sm cursor-pointer">See more</p>
          </Link>
        </div>

        <Swiper
          slidesPerView="auto"
          spaceBetween={12}
          freeMode
          centeredSlides
          centeredSlidesBounds
          modules={[FreeMode]}
          className="mt-3 w-full"
        >
          {topPlays?.map((song) => (
            <SwiperSlide
              key={song?.key}
              style={{ width: '22%', height: 'auto' }}
              className="shadow-lg rounded-full animate-slideright"
            >
              <Link to={`/artists/${song?.artists?.[0]?.id}`}>
                <img
                  src={song?.artists?.[0]?.profile}
                  alt="name"
                  className="rounded-full w-full aspect-square object-cover"
                  onError={(e) => {
                    e.target.src = profilePicture;
                  }}
                />
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};

export default TopPlay;