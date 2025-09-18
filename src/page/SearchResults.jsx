import React, { useEffect, useState } from 'react'
import Products from '../components/slideproducts/Products';
import PageTransition from '../components/PageTransition';
import SlideProductLoading from '../components/slideproducts/slideProductLoading';
import { useLocation } from 'react-router-dom';

function SearchResults() {

    const [results, setResults] = useState([]);
    const location = useLocation();
    const query = new URLSearchParams(location.search).get("query");
    const [loading, setLoading] = useState(true);

    console.log(results);

    useEffect(() => {
        const fetchResults = async () => {
            try {
                const response = await fetch(
                    `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}`
                );
                const data = await response.json();
                setResults(data.products || []);

            } catch (error) {
                console.error("Error fetching search results:", error);
            } finally {
                setLoading(false);
            }
        };

        if (query) {
            fetchResults();
        }
    }, [query]);

    return (

        <PageTransition key={query}>
            <div className='category-product'>
                {loading ? (
                    <SlideProductLoading key={query} />
                ) : results.length > 0 ? (
                    <div className="container">

                        <div className="top-slide">
                            <h2>
                                {query} : {results.length} results found
                            </h2>
                        </div>

                        <div className="product">
                            {results.map((item) => (
                                <Products key={item.id} item={item} />
                            ))}
                        </div>
                    </div>
                ) : (

                    <div className="container">
                        <h2 
                        style={{ textAlign: "center", margin: "2rem 0" }}>No results found </h2>
                    </div>
                )}
            </div>
        </PageTransition>
    )
}

export default SearchResults
