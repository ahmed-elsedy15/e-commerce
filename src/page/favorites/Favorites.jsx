import React, { useContext } from 'react'
import { CartContext } from '../../components/context/CartContext';
import PageTransition from '../../components/PageTransition';
import Products from '../../components/slideproducts/Products';



function Favorites() {
    const { favorites } = useContext(CartContext);
    return (
        <PageTransition>
            <div className='category-product favoritespage'>
                <div className='container'>
                    <div className="top-slide">
                        <h2>Your Favorites</h2>
                    </div>

                    {favorites.length === 0 ? (
                        <p>No favorites added yet.</p>
                    ) : (
                        <div className="product">
                            {favorites.map(item => (
                                <Products key={item.id} item={item} />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </PageTransition>
    )
}

export default Favorites;
