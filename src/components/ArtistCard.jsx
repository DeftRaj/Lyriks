import { useNavigate } from "react-router-dom";
import { profilePicture } from "../assets";


const ArtistCard = ({track}) => {
  const navigate = useNavigate();
  return(
    <div className="flex flex-col w-full max-w-[320px] sm:w-[205px] p-4 sm:p-3 bg-white/5
      bg-opacity-80 backdrop-blur-sm animate-slideup
      rounded-lg cursor-pointer" onClick={()=> navigate(`/artists/${track?.artists[0]
      .id}`)}>
      <img alt="artist" 
       src={track?.artists?.[0]?.profile}
       className="w-full h-60 sm:h-40 rounded-lg object-cover" 
       onError={(e) => {e.target.src = profilePicture;}}/>
      <p className="mt-4 sm:mt-3 font-semibold text-base text-white
       truncate">{track.subtitle}
       </p> 
    </div>
  );
  
};

export default ArtistCard;
