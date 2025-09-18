import React, { createContext, useEffect, useState } from 'react';

export const CartContext = createContext();

function CartProvider({ children }) {

    // favorites
    const [favorites, setFavorites] = useState(() => {
        const savedFavorites = localStorage.getItem('favorites');
        return savedFavorites ? JSON.parse(savedFavorites) : [];
    });

    const addToFavorites = (item) => {
        // منع إضافة عنصر مكرر إلى المفضلة
        if (!favorites.some(favItem => favItem.id === item.id)) {
            setFavorites((prevFavorites) => [...prevFavorites, item]);
        }
    };

    const removeFromFavorites = (id) => {
        setFavorites((prevFavorites) => prevFavorites.filter(item => item.id !== id));
    };

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }, [favorites]);

    // cart
    const [cartItems, setCartItems] = useState(() => {
        const savedCartItems = localStorage.getItem('cartItems');
        return savedCartItems ? JSON.parse(savedCartItems) : [];
    });

    // removeFromCart الحذف من السلة
    const removeFromCart = (itemId) => {
        setCartItems((prevItems) => prevItems.filter(item => item.id !== itemId));
    };

    // updateCartItemQuantity تحديث كمية العنصر في السلة
    const updateCartItemQuantity = (itemId, newQuantity) => {
        setCartItems((prevItems) =>
            prevItems.map(item =>
                item.id === itemId ? { ...item, quantity: Math.max(1, newQuantity) } : item
            )
        );
    };

    // إضافة عنصر إلى السلة
    const addToCart = (item) => {
        // التحقق مما إذا كان العنصر موجودًا بالفعل في السلة
        const existingItem = cartItems.find(cartItem => cartItem.id === item.id);
        
        if (existingItem) {
            // إذا كان العنصر موجودًا، زيادة الكمية
            updateCartItemQuantity(item.id, existingItem.quantity + 1);
        } else {
            // إذا كان العنصر غير موجود، إضافته بكمية 1
            setCartItems((prevItems) => [...prevItems, { ...item, quantity: 1 }]);
        }
    };

    // تفريغ السلة بالكامل
    const clearCart = () => {
        console.log('Clearing cart - current items:', cartItems.length);
        setCartItems([]);
    };

    // حفظ السلة في التخزين المحلي
    useEffect(() => {
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }, [cartItems]);

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                updateCartItemQuantity,
                clearCart, // إضافة دالة تفريغ السلة
                favorites,
                addToFavorites,
                removeFromFavorites
            }}>
            {children}
        </CartContext.Provider>
    );
}

export default CartProvider;