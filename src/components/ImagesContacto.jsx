import { useState, useRef, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Scrollbar, A11y } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const images = [
  "/assets/Header.webp",
  "/assets/Header1.webp",
  "/assets/Header2.webp",
  "/assets/Header3.webp",
  "/assets/Header4.webp",
  "/assets/Header5.webp",
  "/assets/Header6.webp",
  "/assets/Header7.webp",
  "/assets/Header8.webp",
  "/assets/Header9.webp",
  "/assets/Header10.webp",
  "/assets/Header11.webp",
  "/assets/Header12.webp",
];

const ImagenesContacto = () => {
  const [showModal, setShowModal] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  const handleClick = (index) => {
    setCurrentImage(index);
    setShowModal(true);
  };

  // Inicializar navegación después de render
  useEffect(() => {
    if (swiperRef.current) {
      swiperRef.current.params.navigation.prevEl = prevRef.current;
      swiperRef.current.params.navigation.nextEl = nextRef.current;
      swiperRef.current.navigation.init();
      swiperRef.current.navigation.update();
    }
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto my-10">
      <Swiper
        modules={[Navigation, Scrollbar, A11y]}
        onSwiper={(swiper) => (swiperRef.current = swiper)}
        spaceBetween={20}
        slidesPerView={1}
        loop={window.innerWidth >= 768}
        scrollbar={{ draggable: window.innerWidth < 768 }}
      >
        {images.map((img, index) => (
          <SwiperSlide key={index} className="flex justify-center items-center">
            <img
              src={img}
              lazy="loading"
              alt={`Contacto ${index}`}
              className="md:w-full md:h-full h-[60dvh] object-cover rounded-lg shadow-md cursor-pointer hover:opacity-80 transition"
              onClick={() => handleClick(index)}
            />
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Navegación personalizada */}
      <div className="flex justify-center items-center mt-4 space-x-4">
        <button
          ref={prevRef}
          className="bg-yellow-400 bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-80"
        >
          <FaArrowLeft />
        </button>
        <button
          ref={nextRef}
          className="bg-yellow-400 bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-80"
        >
          <FaArrowRight />
        </button>
      </div>

      {/* Modal */}
      {showModal && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setShowModal(false)}
        >
          <img
            src={images[currentImage]}
            alt={`Contacto ${currentImage}`}
            className="max-w-full max-h-[90vh] rounded-lg"
          />
          <button
            className="absolute top-4 right-4 text-white text-4xl hover:text-yellow-500"
            onClick={() => setShowModal(false)}
          >
            &times;
          </button>
        </div>
      )}
    </div>
  );
};

export default ImagenesContacto;
