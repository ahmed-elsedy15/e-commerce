import React, { useEffect, useState } from "react";
import PageTransition from "../../components/PageTransition";
import SlideProducts from "../../components/slideproducts/slideproducts";
import SlideProductLoading from "../../components/slideproducts/slideProductLoading";
import "./proo.css";
import Footer from "../../components/footer/Footer";

const categories = [
  "beauty",
  "fragrances",
  "furniture",
  "groceries",
  "home-decoration",
  "kitchen-accessories",
  "laptops",
  "mens-shirts",
  "mens-shoes",
  "mens-watches",
  "mobile-accessories",
  "motorcycle",
  "skin-care",
  "smartphones",
  "sports-accessories",
  "sunglasses",
  "tablets",
  "tops",
  "vehicle",
  "womens-bags",
  "womens-dresses",
  "womens-jewellery",
  "womens-shoes",
  "womens-watches",
];



function Products() {
  const [products, setProducts] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const results = await Promise.all(
          categories.map(async (category) => {
            const res = await fetch(
              `https://dummyjson.com/products/category/${category}`
            );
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
        <h2 className="text-name">All Products</h2>

        {loading
          ? categories.map((category) => (
              <SlideProductLoading key={category} />
            ))
          : categories.map((category) => (
              <SlideProducts
                key={category}
                title={category.replace(/-/g, " ")} // يخلي الاسم منسق
                data={products[category] || []}
              />
            ))}

      </div>
      <Footer />
    </PageTransition>
    )
}

export default Products
