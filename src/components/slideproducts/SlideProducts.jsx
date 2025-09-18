import React from 'react'
import Products from './Products'
import './slideproducts.css'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Autoplay, Navigation } from 'swiper/modules';

function SlideProducts({ data, title }) {
  return (

    <div className="slide-products slide">
      <div className="container">
        <div className="top-slide">
          <h2>{title}</h2>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.</p>
        </div>

        <Swiper
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          spaceBetween={30} // المسافة بين المنتجات
          navigation={true}
          breakpoints={{
            1280: { slidesPerView: 5 }, // ديسكتوب كبير
            1024: { slidesPerView: 4 }, // لابتوب/تابلت كبير
            768: { slidesPerView: 3 },  // موبايل كبير
            430: { slidesPerView: 2 },  // موبايل صغير
            375: { slidesPerView: 2 },  // موبايل صغير جداً
            320: { slidesPerView: 2},  // موبايل صغير جداً
          }}
          modules={[Autoplay, Navigation]}
          className="mySwiper"
        >
          {data && data.map((item) => (
            <SwiperSlide key={item.id}>
              <Products item={item} />
            </SwiperSlide>
          ))}
        </Swiper>


      </div>


    </div>
  )
}

export default SlideProducts
