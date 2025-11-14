import React from 'react'
import { DropdownButton, Dropdown } from 'react-bootstrap'
import styles from './Home.module.css'

const GenreDropdown = ({ onSelectGenre }) => {

  const genres = [
    { id: 28, name: "Action" },
    { id: 12, name: "Adventure" },
    { id: 16, name: "Animation" },
    { id: 35, name: "Comedy" },
    { id: 80, name: "Crime" },
    { id: 99, name: "Documentary" },
    { id: 18, name: "Drama" },
    { id: 10751, name: "Family" },
    { id: 14, name: "Fantasy" },
    { id: 36, name: "History" },
    { id: 27, name: "Horror" },
    { id: 10402, name: "Music" },
    { id: 9648, name: "Mystery" },
    { id: 10749, name: "Romance" },
    { id: 878, name: "Science Fiction" },
    { id: 10770, name: "TV Movie" },
    { id: 53, name: "Thriller" },
    { id: 10752, name: "War" },
    { id: 37, name: "Western" }
  ];

  return (
    <div className={`input-group ${styles.searchBar}`}>
      <DropdownButton id='dropdown-item-button' title="🎭 Genre" 
      variant='danger' align='end'>
        <div style={{maxHeight:'250px',overflowY:'auto'}}>
        {genres.map((genre) => (
          <Dropdown.Item key={genre.id} as="button"
            onClick={() => onSelectGenre(genre.id, genre.name)}>
            {genre.name}
          </Dropdown.Item>
        ))}
        </div>
      </DropdownButton>
    </div>
  )
}

export default GenreDropdown
