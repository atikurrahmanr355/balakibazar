import React from "react";
import logo from '../../images/Logo.svg';
import './Header.css';
import NavigationBar from "../NavigationBar/NavigationBar";
import Search from "../Search/Search";

const Header = () =>{
    return (
        <div className="header">
           <div className="logo">
                <img src={logo} alt="" />
           </div>
           <NavigationBar></NavigationBar>
        </div>
    );
};

export default Header;