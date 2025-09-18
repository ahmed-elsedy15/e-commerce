import React, { useEffect, useState } from "react";
import { IoMdMenu, IoMdArrowDropdown } from "react-icons/io";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { name: "Home", link: "/" },
  { name: "Products", link: "/products" },
  { name: "About Us", link: "/about" },
  { name: "Blog", link: "/blog" },
  { name: "Contact Us", link: "/contact" },
];

function BtmHeader() {
  const location = useLocation();
  const [categories, setCategories] = useState([]);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setIsCategoryOpen(false);
    setIsMenuOpen(false);
  }, [location]);

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="btm-header">
      <div className="container">
        {/* Browse Category (دايمًا موجود) */}
        <div className="category_nav">
          <div
            className="category_btn"
            onClick={() => setIsCategoryOpen(!isCategoryOpen)}
          >
            <IoMdMenu />
            <p>Browse Category</p>
            <IoMdArrowDropdown />
          </div>

          <div
            className={`category-nav-list ${isCategoryOpen ? "active" : ""}`}
          >
            {categories?.map((category, index) => (
              <Link key={index} to={`/category/${category.slug }`} onClick={() => setIsCategoryOpen(false)}>
                {category.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Burger Menu Icon (للموبايل) */}
        <div className="burger" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </div>

        {/* Side Menu */}
        <nav className={`side-menu ${isMenuOpen ? "open" : ""}`}>
          <ul className="nav-links">
            {navLinks.map((item) => (
              <li
                key={item.name}
                className={location.pathname === item.link ? "active" : ""}
              >
                <Link to={item.link}>{item.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Nav Links للكمبيوتر */}
        <ul className="nav-links desktop">
          {navLinks.map((item) => (
            <li
              key={item.name}
              className={location.pathname === item.link ? "active" : ""}
            >
              <Link to={item.link}>{item.name}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default BtmHeader;
