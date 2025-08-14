// CompanySlider.jsx
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

export default function CompanySlider() {
  const slides = [
    ["/images/baryani.jpeg", "/images/images (8).jpeg", "/images/images (7).jpeg"],
    ["/images/Beef Burger.jpeg", "/images/Beef Burger2.jpeg", "/images/Beef Burger.jpeg"],
    ["/images/images (1).jpeg", "/images/images (3).jpeg", "/images/images (5).jpeg"]
  ];

  return (
    <Swiper
      modules={[Autoplay, Pagination]}
      autoplay={{ delay: 3000 }}
      loop={true}
      pagination={{ clickable: true }}
      className="w-full h-[300px]"
    >
      {slides.map((group, index) => (
        <SwiperSlide key={index}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-full px-4 ">
            {group.map((src, i) => (
              <div key={i} className="rounded-lg overflow-hidden shadow-lg">
                <img
                  src={src}
                  alt={`Slide ${index + 1} - Image ${i + 1}`}
                  className="w-full h-full object-cover "
                />
              </div>
            ))}
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
