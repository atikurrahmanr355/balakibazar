import React from 'react';
import './Product.css';

const Product = (props) => {
    const {img, name, category, seller, price, stock, ratings} = props.product;
    return (
        <div>
            <div className="cart">
                <div className="img">
                    <img src={img} alt="" />
                </div>
                <h3 className='common'>{name}</h3>
                <div className="details">
                        <div className="detail1">
                            <h4 className='common'>{category}</h4>
                            <h4 className='common'>By: {seller}</h4>
                            <h5 className='common priceColor'>${price}</h5>
                            <small className='common'>Only {stock} left in stock - order soon</small>

                            <button className="button" type='submit' onClick={() => props.handleAddProduct(props.product)}> <i className="fa-solid fa-cart-shopping"></i> Add to cart</button>
                        </div>
                        <div className="detail2">
                            Ratings: {ratings}
                        </div>
                </div>
            </div>
        </div>
    );
};

export default Product;