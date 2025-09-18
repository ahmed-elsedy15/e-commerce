import React, { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    }, [pathname]); // مهم تضيف dependency

    return null; // مش محتاج ترجع div فاضي
}

export default ScrollToTop;
