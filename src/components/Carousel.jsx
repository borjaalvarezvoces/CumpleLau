import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import '../styles/carousel.css'; // We will create this for specific overrides or just use inline/global
import foto2 from '../assets/foto2.jpg';
import foto3 from '../assets/foto3.jpg';

// Placeholder images - replace with generated assets later
const images = [
    foto2, foto3
];

const Carousel = () => {
    return (
        <div className="carousel-container">
            <Swiper
                modules={[Autoplay, Pagination, EffectFade]}
                effect="fade"
                spaceBetween={0}
                slidesPerView={1}
                pagination={{ clickable: true }}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                className="hero-swiper"
            >
                {images.map((src, index) => (
                    <SwiperSlide key={index}>
                        <div
                            className="slide-image"
                            style={{ backgroundImage: `url(${src})` }}
                        />
                        <div className="slide-overlay" />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default Carousel;
