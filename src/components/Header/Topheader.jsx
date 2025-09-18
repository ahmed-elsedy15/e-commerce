import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CiHeart } from "react-icons/ci";
import { TiShoppingCart } from "react-icons/ti";
import './header.css'
import { CartContext } from '../context/CartContext';
import SearchBox from './searchBox';

function Topheader() {

    const { cartItems, favorites } = useContext(CartContext);

    return (
        <div className="top-header">
            <div className="container">
                <Link className='logo' to="/" > <img src="img/logo2.png" alt="logo2" /> </Link>

                <SearchBox />

                <div className="header_icons">
                    <div className="icon">
                        <Link to="/favorites">
                            <CiHeart />
                            <span className="count">{favorites.length}</span>
                        </Link>
                    </div>

                    <div className="icon">
                        <Link to="/cart">
                            <TiShoppingCart />
                            <span className="count">{cartItems.length}</span>
                        </Link>
                    </div>

                </div>

            </div>


        </div>
    )
}

export default Topheader
