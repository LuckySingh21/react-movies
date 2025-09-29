import { useEffect, useState } from 'react'
import { useDebounce } from 'react-use';
import { updateSearchCount, getTrendingMovies } from '../appwrite.js';
import Search from './components/Search.jsx'
import Spinner from './components/Spinner.jsx'
import MovieCard from './components/MovieCard.jsx';

const API_BASE_URL = 'https://api.themoviedb.org/3';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
}

const App = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [errMsg, setErrMsg] = useState('')
  const [movieList, setMovieList] = useState([])
  const [trendingMovies, setTrendingMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('');



  useDebounce(
    () => {
      setDebouncedSearchTerm(searchTerm);
    },
    1000,
    [searchTerm]
  );
  const fetchMovies = async (query = '') => {
    setLoading(true);
    setErrMsg('');
    try {
      const endpoint = query
        ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
        : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;
      const response = await fetch(endpoint, API_OPTIONS);
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const data = await response.json();
     console.log(Array.isArray(data.results), data.results.length);
     setMovieList(data.results);
      if(query && data.results.length > 0) await updateSearchCount(query, data.results[0]);
    } catch (error) {
      console.error('Error fetching movies:', error);
      setErrMsg('Failed to fetch movies. Please try again later.');
    }finally {
      setLoading(false);
    }
  }

  const loadTrendingMovies = async () => {
    try {
      const trending = await getTrendingMovies();
      setTrendingMovies(trending);
    } catch (error) {
      console.error('Error loading trending movies:', error);
    }
  }

  useEffect(() => {
    fetchMovies(debouncedSearchTerm);
  }, [debouncedSearchTerm]);

  useEffect(() => {
    loadTrendingMovies();
  }, []);

  return (
   <main>
    <div className='pattern'/>
    <div className='wrapper'>
      <header>
        <img src='/images/hero.png' alt='hero' />
        <h1>Find <span className='text-gradient'>Movies</span> you'll love without the hassle</h1>
        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      </header>
      {trendingMovies.length > 0 && (
          <section className="trending">
            <h2>Trending Movies</h2>

            <ul>
              {trendingMovies.map((movie, index) => (
                <li key={movie.$id}>
                  <p>{index + 1}</p>
                  <img src={movie.poster_url} alt={movie.title} />
                </li>
              ))}
            </ul>
          </section>
        )}

      <section className='all-movies text-white'>
        <h2 className=' text-center'>All Movies</h2>
        {loading ? <Spinner /> : errMsg ? <p className='text-red-500 text-center mt-4'>{errMsg}</p> : (
          <ul>
          {movieList.length > 0 ? movieList.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          )) : <p className='text-center'>No movies found</p>}
          </ul>
        )}
      </section>
    </div>
     
   </main>
  )
}

export default App
