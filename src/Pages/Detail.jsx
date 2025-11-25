import React, {useEffect, useState} from 'react'
import {useParams} from 'react-router-dom'
import Spinner from "../components/Spinner.jsx";

const Detail = () => {

    const movie = useParams()
    const [isLoading, setIsLoading] = useState(false)
    const API_BASE_URL = 'https://api.themoviedb.org/3'
    const API_KEY = import.meta.env.VITE_TMDB_API_KEY
    const [errorMessage, setErrorMessage] = useState('')
    const [movieDetail, setMovieDetail] = useState(null)
    const [isCredited, setIsCredited] = useState([])

    const API_OPTIONS = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: `Bearer ${API_KEY}`,
        }
    };
    
    const fetchMovie = async () => {
        setIsLoading(true);
        setErrorMessage('')
        
        try {
            const endpoint = `${API_BASE_URL}/movie/${movie.id}?language=en-US`
            const credit = `${API_BASE_URL}/movie/${movie.id}/credits?language=en-US`
            const response = await fetch(endpoint, API_OPTIONS)
            const creditResponse = await fetch(credit, API_OPTIONS)

            if (!response.ok) {
                throw new Error(`Could not find movie ${movie.id}`)
            }

            const data = await response.json()

            if (!creditResponse) {
                throw new Error('cast not available')
            }
             const creditData = await creditResponse.json()

            console.log(data, creditData)

            if (data.Response || creditData.Response === 'false') {
                setErrorMessage(data.Error || 'fail to fetch movies')
                setMovieDetail(data)
                setIsCredited(creditData)

            }

            setMovieDetail(data)
            setIsCredited(creditData)

        }
            
        catch (error) {
           console.log(`Error fetching movie details: ${error}`)
            setErrorMessage('error trying to fetch movie detail. Please try again')
        }finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchMovie()
    }, [movie.id]);
    

  return (
    <div>
        {isLoading ? (<Spinner/>): errorMessage ? (<p className='err'>{errorMessage}</p>):
           movieDetail ? (
            <div className='movieDetail'>
                <div className='bana-image'>
                  <img src={movieDetail.poster_path ? `https://image.tmdb.org/t/p/w500/${movieDetail.poster_path}`
                  : '/src/assets/No-poster.png'} alt={movieDetail.title}/>
                </div>
                <div className='detailTitle'>
                    <h1>{movieDetail.title}</h1>
                    <div className='detailInfo'>

                        <span>{movieDetail.release_date ? movieDetail.release_date.split('-')[0] :  'N/A' }</span>  |
                        <span>{movieDetail.original_language}</span>  |
                        <span>
                            <img src='/src/assets/Rating.png' alt='Rating' />
                            {movieDetail.vote_average ? movieDetail.vote_average.toFixed(1) : 'N/A'}
                        </span>
                    </div>
                    <div className= 'overview'>
                        <h2>Overview</h2>
                        <p>{movieDetail.overview}</p>
                    </div>
                    <div className='genn'>
                       <div className='genre cos'>
                           {movieDetail.genres.map((genres) => (
                               <div className='ge' key={genres.id}><h3>{genres.name}</h3></div>
                           ))}
                       </div>

                    </div>
                    <div className='profile-card'>
                        {isCredited.cast.slice(0, 5).map((cast) => (
                            <div className='profile' key={cast.id}><img src={cast.profile_path ? `https://image.tmdb.org/t/p/w500/${cast.profile_path}` : '/src/assets/No-Poster.png'} alt={cast.name}/></div>
                        ))}
                    </div>
                </div>
            </div>
           ): null
        }
    </div>
  )
}

export default Detail