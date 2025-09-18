import React from 'react'

function SlideProductLoading() {
    return (
        <div className='loading-slide'>
            <div className="slide-products slide">
                <div className="container">
                    <div className="top-slide">
                        <h2 className='skeleton'></h2>
                        <p className='skeleton'></p>
                    </div>


                    <div className="products-loading">

                        <div className="products">
                            <div className="img-product skeleton"> </div>
                            <div className="content skeleton"></div>
                            <div className="content skeleton"></div>
                        </div>

                        <div className="products">
                            <div className="img-product skeleton"> </div>
                            <div className="content skeleton"></div>
                            <div className="content skeleton"></div>
                        </div>

                        <div className="products">
                            <div className="img-product skeleton"> </div>
                            <div className="content skeleton"></div>
                            <div className="content skeleton"></div>
                        </div>

                    </div>





                </div>


            </div>

        </div>
    )
}

export default SlideProductLoading
