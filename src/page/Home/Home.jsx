import React, { useEffect, useState } from 'react'
import Heroslider from '../../components/Heroslider'
import './home.css'
import SlideProducts from '../../components/slideproducts/slideproducts'
import SlideProductLoading from '../../components/slideproducts/slideProductLoading'
import PageTransition from '../../components/PageTransition'
import Footer from '../../components/footer/Footer'



const categories = [
  "smartphones",
  "mobile-accessories",
  "laptops",
  "tablets",
  "mens-watches",
  "womens-watches",

]

function Home() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const results = await Promise.all(
          categories.map(async (category) => {
            const res = await fetch(`https://dummyjson.com/products/category/${category}`);
            const data = await res.json();
            return { [category]: data.products };
          })
        );

        const productsData = Object.assign({}, ...results);
        setProducts(productsData);



      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }

    };





    fetchProducts();
  }, []);


  return (
    <PageTransition>
      <div>
        <Heroslider />

        {loading
          ? categories.map((category) => (
            <SlideProductLoading key={category} />
          ))
          : categories.map((category) => (
            <SlideProducts
              key={category}
              title={category.replace(/-/g, ' ')}
              data={products[category]}
            />
          ))
        }
        <Footer />

      </div>
    </PageTransition>
  )
}


export default Home
