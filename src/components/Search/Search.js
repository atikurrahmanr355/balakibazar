import React from 'react';
import './Search.css';


const Search = () => {
    return (
        <div className='search'>
            <div>
                <input className='search-item' type="search" placeholder='Type here to search' /> 
                <button className='buttons' type="submit">Search</button>
            </div>
        </div>
    );
};

export default Search;