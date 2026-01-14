import React, { useEffect, useState } from 'react';
import { getallmovies } from '../calls/movieCalls';
import Navbar from '../components/Navbar';
import MovieCard from './MovieCard';
import { getCurrentUser } from '../calls/authCalls';
import { useDispatch } from 'react-redux';
import { setUserData } from '../redux/userSlice';
import { useNavigate } from 'react-router-dom';

function Home() {
  const [movies, setMovies] = useState(null);
  console.log("hello ", movies);
  const dispatch = useDispatch()
  const navigate = useNavigate()
  useEffect(() => {
    const getMoviesData = async () => {
      const allmovies = await getallmovies();
      setMovies(allmovies.data);
    };
    getMoviesData();
  }, []);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <Navbar />
      <div style={{ 
        padding: '60px 40px',
        maxWidth: '1400px',
        margin: '0 auto',
      }}>
        
        
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent:'center',
          gap:'50px',
        }}>
          {movies && movies.map((movie) => {
            return <MovieCard key={movie._id} movie={movie} onClick={()=>navigate(`/singlemovie/${movie._id}`)}/>
          })}
        </div>
      </div>
    </div>
  );
}

export default Home;