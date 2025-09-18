import React, { useContext } from 'react'
import { FaRegHeart, FaRegStarHalfStroke, FaShare } from 'react-icons/fa6'
import { IoIosStar } from 'react-icons/io'
import { TiShoppingCart } from 'react-icons/ti'
import { CartContext } from '../../components/context/CartContext';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import './productDetails.css';

function ProductInfo({ product }) {

    const { addToCart, cartItems, addToFavorites, removeFromFavorites, favorites } = useContext(CartContext);
    const cartItemExists = cartItems.some(cartItem => cartItem.id === product.id);

    const navigate = useNavigate();

    const handleAddToCart = () => {
        addToCart(product);

        toast.success(
            <div className="toast-wrapper">
                <img src={product.images[0]} alt="" className='toast-img' />

                <div className="toast-content">
                    <strong>{product.title} </strong>
                    <span>added to cart</span>

                    <div>
                        <button
                            onClick={() => navigate('/cart')}>
                            view cart
                        </button>
                    </div>
                </div>
            </div>
            , { duration: 3500 }
        )
    };

    // favorites
    const infav = favorites.some(favItem => favItem.id === product.id);

    const handleAddToFavorites = () => {
        if (infav) {
            removeFromFavorites(product.id);
            toast.error(`${product.title} removed from favorites`);

        } else {
            addToFavorites(product);
            toast.success(`${product.title} added to favorites`);
        }
    };

    return (
        <div className="details-items">
            <h1 className='name'>{product.title}</h1>
            <div className="stars">
                <IoIosStar />
                <IoIosStar />
                <IoIosStar />
                <IoIosStar />
                <FaRegStarHalfStroke />
            </div>
            <p className='price'> ${product.price}</p>

            <h5>Availability: <span>{product.availabilityStatus}</span></h5>
            <h5>Brand: <span>{product.brand}</span></h5>
            <p className='desc'> {product.description}</p>
            <h5 className='stock'><span>Hurry up! Only {product.stock} left in stock</span></h5>

            <button className={`btn ${cartItemExists ? 'in-cart' : ''}`} onClick={handleAddToCart}>
                {cartItemExists ? 'Items in Cart' : 'Add to Cart'} <TiShoppingCart />
            </button>

            <div className="icons">
                <span className={`btn-favorite ${infav ? 'in-fav' : ''}`}
                    onClick={handleAddToFavorites}>
                    <FaRegHeart />
                </span>
                
                <span><FaShare /></span>
            </div>
        </div>
    )
}

export default ProductInfo
