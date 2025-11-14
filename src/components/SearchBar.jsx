import React from 'react'
import styles from './Home.module.css'
import { Button } from 'react-bootstrap'

const SearchBar = ({searchQuery,setSearchQuery,onSearch}) => {

    const handleKeyPress=(event)=>{
        if(event.key==="Enter"){
            onSearch();
        }
    }
    
  return (
   <div className={`input-group ${styles.searchBar}`}>
    <Button  className="bi bi-search" onClick={onSearch}></Button>
    <input type="text"
     className='form-control'
     name='searchbox'
      placeholder='Search for a movie' 
      value={searchQuery}
      onChange={(event)=>setSearchQuery(event.target.value)}
      onKeyDown={handleKeyPress}
      />
      
    </div>
  )
}

export default SearchBar
