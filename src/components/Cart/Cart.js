import React from 'react';

const Cart = (props) => {
    const cart = props.cart;
    console.log(cart);
    // const totalPrice = cart.reduce((total,prd) => total + prd.price, 0);
    let totalPrice = 0;
    for (let i = 0; i < cart.length; i++) {
        const product = cart[i];
        totalPrice = totalPrice + product.price;
        
    }

    let shipping = 0;
    if (totalPrice > 100) {
        shipping = 9.99;
    }
    else if (totalPrice <= 100 && totalPrice >= 21) {
        shipping = 15.88;
    }
    else if (totalPrice > 0 && totalPrice <= 20) {
        shipping = 5;
    }
    let tex = totalPrice * 0.05;

    const formatNumber = num => {
        const precision = num.toFixed(2);
        return Number(precision);
    }
    return (
        <div>
            <h3>Order Summary</h3>
            <p>Items Ordered: {cart.length}</p>
            <p>Price: {formatNumber(totalPrice)}</p>
            <p><small>Shipping Cost: {formatNumber(shipping)}</small></p>
            <p><small>TEX & VAT: {formatNumber(tex)}</small></p>
            <p>Total Price: {totalPrice + shipping + tex}</p>
        </div>
    );
};

export default Cart;