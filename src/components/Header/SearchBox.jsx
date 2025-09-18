import React, { useState, useEffect } from 'react'
import { FaSearch } from 'react-icons/fa'
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './SearchBox.css'   // ✅ استدعاء ملف CSS
import { u } from 'motion/react-client';

function SearchBox() {
    const [searchTerm, setSearchTerm] = useState("");
    const [suggestions, setSuggestions] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const fetchSuggestions = async () => {
            if (searchTerm.trim() === "") {
                setSuggestions([]);
                return;
            }

            try {
                setLoading(true);
                const response = await fetch(
                    `https://dummyjson.com/products/search?q=${encodeURIComponent(searchTerm)}`
                );
                const data = await response.json();
                setSuggestions(data.products || []);
            } catch (error) {
                console.error("Error fetching suggestions:", error);
            } finally {
                setLoading(false);
            }
        };

        const debounce = setTimeout(fetchSuggestions, 400);
        return () => clearTimeout(debounce);
    }, [searchTerm]);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim() !== "") {
            navigate(`/search?query=${encodeURIComponent(searchTerm.trim())}`);
            setSuggestions([]);
        }
    };

    const handleSuggestionClick = (item) => {
        setSearchTerm(item.title);
        setSuggestions([]);
        navigate(`/search?query=${encodeURIComponent(item.title)}`);
    };

    useEffect(() => {
        // مسح مربع البحث عند التنقل إلى صفحة جديدة
        setSearchTerm("");
        setSuggestions([]);
    }, [location.pathname]);

    return (
        <div className="search-box-container">
            <form className='search-box' onSubmit={handleSearch}>
                <input
                    type="text"
                    name='search'
                    id='search'
                    placeholder="Search For products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    autoComplete="off"
                />
                <button type="submit"><FaSearch /></button>
            </form>

            {/* ✅ الاقتراحات */}
            {suggestions.length > 0 && (
                <ul className="suggestions-list">
                    {loading ? (
                        <li className="suggestion-item">Loading...</li>
                    ) : (
                        suggestions.slice(0, 5).map((item) => (
                            <li key={item.id} className="suggestion-item">
                                <Link
                                    to={`/products/${item.id}`}
                                    className="suggestion-link"
                                    onClick={() => handleSuggestionClick(item)}
                                >
                                    <img
                                        src={item.thumbnail}
                                        alt={item.title}
                                        className="suggestion-img"
                                    />
                                    <span>{item.title}</span>
                                </Link>
                            </li>
                        ))
                    )}
                </ul>
            )}

        </div>
    );
}

export default SearchBox;
