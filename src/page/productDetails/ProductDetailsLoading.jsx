import React from 'react'

function ProductDetailsLoading() {
    return (
        <div className="loading-items">
            <div className="items-details">
                <div className="container">

                    {/* مكان الصورة */}
                    <div className="img-items skeleton"></div>

                    {/* مكان النصوص */}
                    <div className="details-items">
                        <h5 className="loading-TextDetailsItem skeleton"></h5>
                        <h5 className="loading-TextDetailsItem skeleton"></h5>
                        <h5 className="loading-TextDetailsItem skeleton"></h5>
                        <h5 className="loading-TextDetailsItem skeleton"></h5>
                        <h5 className="loading-TextDetailsItem skeleton"></h5>
                        <h5 className="loading-TextDetailsItem skeleton"></h5>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductDetailsLoading
