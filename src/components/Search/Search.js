import React from 'react';
import './Search.css';


const Search = (props) => {
    const cart = props.cart;
    return (
        <div className='search'>
            <div>
                <input className='search-item' type="search" placeholder='Type here to search' /> 
                <i className="fa-solid fa-cart-shopping main-cart"></i> <span className="itemCount">{cart.length}</span> 
            </div>
        </div>
    );
};

export default Search;