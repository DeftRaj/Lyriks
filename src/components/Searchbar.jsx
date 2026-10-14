import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { FiSearch } from 'react-icons/fi';


const Searchbar = () =>{ 
  const navigate = useNavigate();
  const location = useLocation();
  const inputRef = useRef(null);
  const [searchTerm, setSearchTerm] =useState("");

  // Whenever the user lands on the bare Search page (e.g. via the sidebar link),
  // start with an empty box and put the cursor in it so they can type right away.
  useEffect(() => {
    if (location.pathname === '/search' || location.pathname === '/search/') {
      setSearchTerm("");
      inputRef.current?.focus();
    }
  }, [location.key]);

  // Clicking / tabbing into the search bar from any other page takes the user to the Search page.
  // If they are already on the Search page (or its results), stay where they are.
  const handleFocus = () => {
    if (location.pathname.startsWith('/search')) return;
    const term = searchTerm.trim();
    navigate(term ? `/search/${encodeURIComponent(term)}` : '/search');
  };

  const handleSubmit =(e)=> {
    e.preventDefault();
     if (!searchTerm.trim()) return;

    navigate(`/search/${encodeURIComponent(searchTerm.trim())}`);
  }
  
  return(
  <form onSubmit={handleSubmit} autoComplete="off" className="p-2 text-gray-400
   focus-within:text-gray-600 w-full relative z-30">
   <label htmlFor='search-field' className='sr-only'>
    Search Songs
   </label>
   <div className='flex flex-row justify-start items-center'>
      <FiSearch className='w-5 h-5 ml-4'/>
        <input
         ref={inputRef}
         name='search-field'
         autoComplete='off'
         id='search-field'
         placeholder='Search'
         type='search'
         value={searchTerm}
         onFocus={handleFocus}
         onChange={(e)=>setSearchTerm(e.target.value)}
         className='flex-1 bg-transparent border-none 
          outline-none placeholder-gray-500 text-base
           text-white p-4'
         />
   </div>

  </form>
 
);
}

export default Searchbar;
