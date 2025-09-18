import React, { useState, useContext } from 'react';
import { CartContext } from '../../components/context/CartContext';
import PageTransition from '../../components/PageTransition';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import './checkout.css';

function Checkout() {
    const { cartItems, clearCart } = useContext(CartContext);
    const navigate = useNavigate();
    
    const [formData, setFormData] = useState({
        email: 'test@example.com',
        firstName: 'John',
        lastName: 'Doe',
        address: '123 Main Street',
        city: 'New York',
        postalCode: '10001',
        country: 'United States',
        cardNumber: '4242424242424242',
        cardExpiry: '12/25',
        cardCVC: '123',
        cardName: 'John Doe'
    });
    
    const [errors, setErrors] = useState({});
    const [isProcessing, setIsProcessing] = useState(false);
    
    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const shipping = subtotal > 0 ? 5.99 : 0;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;
    
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        
        // مسح الخطأ عند تعديل الحقل
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };
    
    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.email) newErrors.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
        
        if (!formData.firstName) newErrors.firstName = 'First name is required';
        if (!formData.lastName) newErrors.lastName = 'Last name is required';
        if (!formData.address) newErrors.address = 'Address is required';
        if (!formData.city) newErrors.city = 'City is required';
        if (!formData.postalCode) newErrors.postalCode = 'Postal code is required';
        if (!formData.country) newErrors.country = 'Country is required';
        
        if (!formData.cardNumber) newErrors.cardNumber = 'Card number is required';
        else if (!/^\d{16}$/.test(formData.cardNumber.replace(/\s/g, ''))) newErrors.cardNumber = 'Card number must be 16 digits';
        
        if (!formData.cardExpiry) newErrors.cardExpiry = 'Expiry date is required';
        else if (!/^\d{2}\/\d{2}$/.test(formData.cardExpiry)) newErrors.cardExpiry = 'Use format MM/YY';
        
        if (!formData.cardCVC) newErrors.cardCVC = 'CVC is required';
        else if (!/^\d{3,4}$/.test(formData.cardCVC)) newErrors.cardCVC = 'CVC must be 3 or 4 digits';
        
        if (!formData.cardName) newErrors.cardName = 'Name on card is required';
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        
        console.log('Form submitted', formData);
        
        if (!validateForm()) {
            console.log('Form validation failed', errors);
            toast.error('Please fix the errors in the form.');
            return;
        }
        
        setIsProcessing(true);
        console.log('Starting payment processing...');
        
        try {
            // محاكاة عملية الدفع - نجاح مضمون للتجربة
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            // عرض رسالة النجاح
            console.log('Payment successful, showing toast');
            toast.success('Order placed successfully!');
            
            // تفريغ السلة
            console.log('Before clearing cart');
            clearCart();
            console.log('After clearing cart');
            
            // الانتقال إلى السلة بعد نجاح الطلب
            setTimeout(() => {
                console.log('Navigating to cart');
                navigate('/cart');
            }, 1500);
            
        } catch (error) {
            console.error('Payment error:', error);
            toast.error('Failed to place order. Please try again.');
        } finally {
            setIsProcessing(false);
        }
    };
    
    if (cartItems.length === 0) {
        return (
            <PageTransition>
                <div className="empty-checkout">
                    <h2>Your cart is empty</h2>
                    <p>Please add items to your cart before proceeding to checkout.</p>
                    <button onClick={() => navigate('/products')}>Shop Now</button>
                </div>
            </PageTransition>
        );
    }
    
    return (
        <PageTransition>
            <div className="checkout-container">
                <h1>Checkout</h1>
                
                <div className="checkout-content">
                    <form className="checkout-form" onSubmit={handleSubmit}>
                        <div className="form-section">
                            <h2>Contact Information</h2>
                            <div className="form-group">
                                <label htmlFor="email">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className={errors.email ? 'error' : ''}
                                />
                                {errors.email && <span className="error-message">{errors.email}</span>}
                            </div>
                        </div>
                        
                        <div className="form-section">
                            <h2>Shipping Address</h2>
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="firstName">First Name</label>
                                    <input
                                        type="text"
                                        id="firstName"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleInputChange}
                                        className={errors.firstName ? 'error' : ''}
                                    />
                                    {errors.firstName && <span className="error-message">{errors.firstName}</span>}
                                </div>
                                <div className="form-group">
                                    <label htmlFor="lastName">Last Name</label>
                                    <input
                                        type="text"
                                        id="lastName"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleInputChange}
                                        className={errors.lastName ? 'error' : ''}
                                    />
                                    {errors.lastName && <span className="error-message">{errors.lastName}</span>}
                                </div>
                            </div>
                            
                            <div className="form-group">
                                <label htmlFor="address">Address</label>
                                <input
                                    type="text"
                                    id="address"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleInputChange}
                                    className={errors.address ? 'error' : ''}
                                />
                                {errors.address && <span className="error-message">{errors.address}</span>}
                            </div>
                            
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="city">City</label>
                                    <input
                                        type="text"
                                        id="city"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleInputChange}
                                        className={errors.city ? 'error' : ''}
                                    />
                                    {errors.city && <span className="error-message">{errors.city}</span>}
                                </div>
                                <div className="form-group">
                                    <label htmlFor="postalCode">Postal Code</label>
                                    <input
                                        type="text"
                                        id="postalCode"
                                        name="postalCode"
                                        value={formData.postalCode}
                                        onChange={handleInputChange}
                                        className={errors.postalCode ? 'error' : ''}
                                    />
                                    {errors.postalCode && <span className="error-message">{errors.postalCode}</span>}
                                </div>
                            </div>
                            
                            <div className="form-group">
                                <label htmlFor="country">Country</label>
                                <input
                                    type="text"
                                    id="country"
                                    name="country"
                                    value={formData.country}
                                    onChange={handleInputChange}
                                    className={errors.country ? 'error' : ''}
                                />
                                {errors.country && <span className="error-message">{errors.country}</span>}
                            </div>
                        </div>
                        
                        <div className="form-section">
                            <h2>Payment Information</h2>
                            <div className="form-group">
                                <label htmlFor="cardNumber">Card Number</label>
                                <input
                                    type="text"
                                    id="cardNumber"
                                    name="cardNumber"
                                    value={formData.cardNumber}
                                    onChange={handleInputChange}
                                    placeholder="1234 5678 9012 3456"
                                    className={errors.cardNumber ? 'error' : ''}
                                />
                                {errors.cardNumber && <span className="error-message">{errors.cardNumber}</span>}
                            </div>
                            
                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="cardExpiry">Expiry Date</label>
                                    <input
                                        type="text"
                                        id="cardExpiry"
                                        name="cardExpiry"
                                        value={formData.cardExpiry}
                                        onChange={handleInputChange}
                                        placeholder="MM/YY"
                                        className={errors.cardExpiry ? 'error' : ''}
                                    />
                                    {errors.cardExpiry && <span className="error-message">{errors.cardExpiry}</span>}
                                </div>
                                <div className="form-group">
                                    <label htmlFor="cardCVC">CVC</label>
                                    <input
                                        type="text"
                                        id="cardCVC"
                                        name="cardCVC"
                                        value={formData.cardCVC}
                                        onChange={handleInputChange}
                                        placeholder="123"
                                        className={errors.cardCVC ? 'error' : ''}
                                    />
                                    {errors.cardCVC && <span className="error-message">{errors.cardCVC}</span>}
                                </div>
                            </div>
                            
                            <div className="form-group">
                                <label htmlFor="cardName">Name on Card</label>
                                <input
                                    type="text"
                                    id="cardName"
                                    name="cardName"
                                    value={formData.cardName}
                                    onChange={handleInputChange}
                                    className={errors.cardName ? 'error' : ''}
                                />
                                {errors.cardName && <span className="error-message">{errors.cardName}</span>}
                            </div>
                        </div>
                        
                        <button 
                            type="submit" 
                            className="place-order-btn"
                            disabled={isProcessing}
                        >
                            {isProcessing ? 'Processing...' : 'Place Order'}
                        </button>
                    </form>
                    
                    <div className="order-summary">
                        <h2>Order Summary</h2>
                        
                        <div className="order-items">
                            {cartItems.map(item => (
                                <div key={item.id} className="order-item">
                                    <div className="item-info">
                                        <img src={item.images[0]} alt={item.title} />
                                        <div>
                                            <h4>{item.title}</h4>
                                            <p>Qty: {item.quantity}</p>
                                        </div>
                                    </div>
                                    <p className="item-price">${(item.price * item.quantity).toFixed(2)}</p>
                                </div>
                            ))}
                        </div>
                        
                        <div className="order-totals">
                            <div className="total-line">
                                <span>Subtotal</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="total-line">
                                <span>Shipping</span>
                                <span>{shipping > 0 ? `$${shipping.toFixed(2)}` : 'Free'}</span>
                            </div>
                            <div className="total-line">
                                <span>Tax</span>
                                <span>${tax.toFixed(2)}</span>
                            </div>
                            <div className="total-line grand-total">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </PageTransition>
    );
}

export default Checkout;