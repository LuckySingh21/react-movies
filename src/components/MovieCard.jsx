import React from 'react'
import noMovie from '/images/no-movie.png'

const MovieCard = ({ movie: {title, poster_path, release_date, original_language, vote_average} }) => {

  return (
    <div className='movie-card'>
      <img src={poster_path ? `https://image.tmdb.org/t/p/w500${poster_path}` : noMovie} alt={title} />
      <div className="mt-4">
        <h3>{title}</h3>
        <div className="content">
            <div className="rating">
                <img src="/images/star.svg" alt="Rating" />
                <p>{vote_average ? Math.round(vote_average * 10) + '%' : 'N/A'}</p>
            </div>
            <span>•</span>
            <p className='lang'>{original_language ? original_language.toUpperCase() : 'N/A'}</p>
            <span>•</span>
            <p className='year'>
                {release_date ? new Date(release_date).getFullYear() : 'N/A'}
            </p>
        </div>
      </div>

    </div>
  )
}

export default MovieCard
