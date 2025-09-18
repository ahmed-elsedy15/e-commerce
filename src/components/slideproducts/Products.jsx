import React, { useContext } from 'react'
import './slideproducts.css';
import { IoIosStar } from "react-icons/io";
import { FaRegStarHalfStroke } from "react-icons/fa6";
import { FaCartArrowDown, FaRegHeart, FaShare } from "react-icons/fa";
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { FaCheck } from "react-icons/fa6";
import { toast } from 'react-hot-toast';

function Products({ item }) {

  const { addToCart, cartItems, addToFavorites, removeFromFavorites, favorites } = useContext(CartContext);
  const cartItemExists = cartItems.some(cartItem => cartItem.id === item.id);
  const navigate = useNavigate();

  // cart
  const handleAddToCart = () => {
    addToCart(item);
    toast.success(
      <div className="toast-wrapper">
        <img src={item.images[0]} alt="" className='toast-img' />

        <div className="toast-content">
          <strong>{item.title} </strong>
          <span>added to cart</span>

          <div>
            <button onClick={() => navigate('/cart')}>view cart</button>
          </div>
        </div>
      </div>
      , { duration: 3500 }
    )
  };

  // favorites
  const infav = favorites.some(favItem => favItem.id === item.id);

  const handleAddToFavorites = () => {
    if (infav) {
      removeFromFavorites(item.id);
      toast.error(`${item.title} removed from favorites`);

    } else {
      addToFavorites(item);
      toast.success(`${item.title} added to favorites`);
    }
  };

  return (
    <div className={`products ${cartItemExists ? 'in-cart' : ''}`}>
      <Link to={`/products/${item.id}`}>

        <span className='check'> <FaCheck /> in cart</span>
        <div className="img-product">
          <img src={item.images[0]} alt="" />
        </div>

        <p className="name-product">{item.title}</p>

        <div className="stars">
          <IoIosStar />
          <IoIosStar />
          <IoIosStar />
          <IoIosStar />
          <FaRegStarHalfStroke />
        </div>

        <p className="price"> <span>$ {item.price}</span> </p>
      </Link>


      <div className="icons">
        <span className='btn-addtocart'
          onClick={handleAddToCart}>
          <FaCartArrowDown />
        </span>

        <span className={`btn-favorite ${infav ? 'in-fav' : ''}`}
          onClick={handleAddToFavorites}>
          <FaRegHeart />
        </span>

        <span><FaShare /></span>
      </div>

    </div>
  )
}

export default Products
