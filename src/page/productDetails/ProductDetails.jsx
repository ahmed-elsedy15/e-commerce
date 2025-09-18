import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import './productDetails.css';
import SlideProducts from '../../components/slideproducts/slideproducts';
import ProductDetailsLoading from './productDetailsLoading';
import SlideProductLoading from '../../components/slideproducts/slideProductLoading';
import Productimg from './productimg';
import ProductInfo from './ProductInfo';
import PageTransition from '../../components/PageTransition';




function ProductDetails() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [loadingRelatedProducts, setLoadingRelatedProducts] = useState(true);



    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const res = await fetch(`https://dummyjson.com/products/${id}`);
                const data = await res.json();
                setProduct(data);
                setLoading(false);
            } catch (error) {
                console.log(error);
            }
        }
        fetchProduct();
    }, [id]);


    useEffect(() => {
        if (product) {
            fetch(`https://dummyjson.com/products/category/${product.category}`)
                .then(res => res.json())
                .then(data => {
                    setRelatedProducts(data.products);
                })
                .catch(error => console.log(error))
                .finally(() => setLoadingRelatedProducts(false));

        }
    }, [product?.category]);




    if (!loading && !product) {
        return <div>Product not found</div>;
    }

    return (
        <PageTransition key={id}>
            <div>
                {loading ? (
                    <ProductDetailsLoading />
                ) : (
                    <div className="items-details">
                        <div className="container">
                            <Productimg product={product} />
                            <ProductInfo product={product} />

                        </div>
                    </div>
                )}

                {loadingRelatedProducts ? (
                    <SlideProductLoading />
                ) : (
                    <SlideProducts key={product.category}
                        data={relatedProducts}
                        title={product.category.replace(/-/g, ' ')} />
                )}
            </div>
        </PageTransition>
    )
}

export default ProductDetails
