import React from 'react'

function productimg({ product }) {
    return (
        <div className="img-items">

            <div className="big-img">
                <img id='big-img' src={product.images[0]} alt={product.title} />
            </div>

            <div className="sm-img">
                {product.images.map((image, index) => (
                    <img key={index}
                        src={image}
                        alt={product.title}
                        onClick={() => document.getElementById('big-img').src = image} />
                ))}
            </div>

        </div>
    )
}

export default productimg
