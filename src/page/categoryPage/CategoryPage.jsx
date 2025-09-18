import { u } from 'motion/react-client';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import Products from '../../components/slideproducts/Products';
import './categoryPage.css';
import SlideProductLoading from '../../components/slideproducts/slideProductLoading';
import PageTransition from '../../components/PageTransition';

function CategoryPage() {

  const { category } = useParams();
  const [categoryProducts, setCategoryProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`https://dummyjson.com/products/category/${category}`)
      .then((response) => response.json())
      .then((data) =>
        setCategoryProducts(data.products))
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <PageTransition key={category}>
      <div className='category-product'>
        {loading ? (
          <SlideProductLoading key={category} />
        ) : (
          <div className="container">

            <div className="top-slide">
              <h2>
                {category} : {categoryProducts.limit}
              </h2>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.</p>
            </div>

            <div className="product">
              {categoryProducts.map((item, index) => (
                <Products key={index} item={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  )
}


export default CategoryPage


