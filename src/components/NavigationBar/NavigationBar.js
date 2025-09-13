import React from "react";
import './NavigationBar.css';
const NavigationBar = () =>{
    return (
        <nav className="navbar">
                <ul>
                    <li><a href="#">Shop</a></li>
                    <li><a href="#">Order Review</a></li>
                    <li><a href="#">Manage Inventory Here</a></li>
                </ul>
        </nav>
    );
};

export default NavigationBar;