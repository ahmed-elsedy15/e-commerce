import React, { useEffect, useState } from "react";
import "./Blog.css";
import { Link } from "react-router-dom";

export default function Blog() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // هنا بنحدد الكاتيجوري اللي عايزينها
        const categories = ["smartphones", "laptops", "womens-bags", "mens-shoes", "sunglasses", "fragrances"];

        Promise.all(
            categories.map((cat) =>
                fetch(`https://dummyjson.com/products/category/${cat}?limit=2`)
                    .then((res) => res.json())
                    .then((data) => data.products)
            )
        )
            .then((results) => {
                // نجمع كل المنتجات من الكاتيجوريز
                const merged = results.flat();
                setProducts(merged);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Error fetching products:", err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <p className="loading">Loading blog articles...</p>;
    }

    return (
        <section className="blog-section">
            <div className="container">
                <h2 className="blog-title">Our Blog</h2>
                <div className="blog-grid">
                    {products.map((product) => (
                        <div className="blog-card" key={product.id}>
                            <img
                                src={product.thumbnail}
                                alt={product.title}
                                className="blog-image"
                            />
                            <div className="blog-content">
                                <h3 className="blog-post-title">{product.title}</h3>
                                <p className="blog-description">
                                    {product.description.length > 250
                                        ? product.description.slice(0, 250) + "..."
                                        : product.description}
                                </p>
                                <Link to={`/products/${product.id}`} className="read-more">
                                    Buy now
                                </Link>
                            </div>

                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
