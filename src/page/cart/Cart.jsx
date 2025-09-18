import React, { useContext } from 'react'
import { CartContext } from '../../components/context/CartContext';
import { FaTrashAlt, FaArrowLeft } from "react-icons/fa";
import './cart.css';
import PageTransition from '../../components/PageTransition';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

function Cart() {
    const { cartItems, removeFromCart, updateCartItemQuantity, clearCart } = useContext(CartContext);
    const navigate = useNavigate();
    
    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const shipping = subtotal > 0 ? 5.99 : 0;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    const handleProceedToCheckout = () => {
        if (cartItems.length > 0) {
            navigate('/checkout');
        } else {
            toast.error('Your cart is empty. Please add items to proceed to checkout.');
        }
    }

    const handleClearCart = () => {
        if (cartItems.length > 0) {
            clearCart();
            toast.success('Cart has been cleared.');
        }
    }

    const handleRemoveItem = (itemId, itemName) => {
        removeFromCart(itemId);
        toast.success(`${itemName} removed from cart.`);
    }

    return (
        <PageTransition>
            <div className='cart-container'>
                <div className="cart-header">
                    <button className="back-button" onClick={() => navigate(-1)}>
                        <FaArrowLeft /> Back
                    </button>
                    <h1>Your Shopping Cart</h1>
                    {cartItems.length > 0 && (
                        <button className="clear-cart-btn" onClick={handleClearCart}>
                            Clear Cart
                        </button>
                    )}
                </div>

                <div className="cart-content">
                    <div className="cart-items">
                        {cartItems.length === 0 ? (
                            <div className="empty-cart">
                                <h2>Your cart is empty</h2>
                                <p>Looks like you haven't added any items to your cart yet.</p>
                                <Link to="/products">
                                    <button className="shop-now-btn">Shop Now</button>
                                </Link>
                            </div>
                        ) : (
                            cartItems.map((item) => (
                                <div className="cart-item" key={item.id}>
                                    <div className="item-image">
                                        <img src={item.images[0]} alt={item.name} />
                                    </div>
                                    
                                    <div className="item-details">
                                        <h3>{item.title}</h3>
                                        <p className="item-price">${item.price.toFixed(2)}</p>
                                        
                                        <div className="quantity-controls">
                                            <button 
                                                onClick={() => updateCartItemQuantity(item.id, item.quantity - 1)}
                                                disabled={item.quantity <= 1}
                                            >
                                                -
                                            </button>
                                            <span className="quantity">{item.quantity}</span>
                                            <button 
                                                onClick={() => updateCartItemQuantity(item.id, item.quantity + 1)}
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                    
                                    <div className="item-total">
                                        <p>${(item.price * item.quantity).toFixed(2)}</p>
                                        <button 
                                            className="remove-item-btn" 
                                            onClick={() => handleRemoveItem(item.id, item.title)}
                                            aria-label="Remove item"
                                        >
                                            <FaTrashAlt />
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                    
                    {cartItems.length > 0 && (
                        <div className="cart-summary">
                            <h2>Order Summary</h2>
                            
                            <div className="summary-line">
                                <span>Subtotal</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                            
                            <div className="summary-line">
                                <span>Shipping</span>
                                <span>{shipping > 0 ? `$${shipping.toFixed(2)}` : 'Free'}</span>
                            </div>
                            
                            <div className="summary-line">
                                <span>Tax</span>
                                <span>${tax.toFixed(2)}</span>
                            </div>
                            
                            <div className="summary-divider"></div>
                            
                            <div className="summary-line total">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                            
                            <button 
                                className="checkout-btn"
                                onClick={handleProceedToCheckout}
                            >
                                Proceed to Checkout
                            </button>
                            
                            <Link to="/products" className="continue-shopping">
                                Continue Shopping
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </PageTransition>
    )
}

export default Cart;