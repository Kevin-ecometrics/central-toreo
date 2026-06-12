import { useState, useRef, useEffect } from "react";
import { Navigation, Pagination, Scrollbar, A11y } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const details = {
  estacionamiento: [
    "Espacios disponibles para visitas con valet parking",
    "Estacionamiento para propietarios subterráneo distribuido en 5 niveles",
  ],
  areasComunes: [
    "Salas de juntas equipadas",
    "Lounge para colaboradores y visitantes",
    "Lobby de recepción",
    "Roof garden con vista panorámica",
    "Salón de usos múltiples para eventos o capacitaciones",
  ],
  accesibilidad: [
    "Instalaciones adaptadas para adultos mayores",
    "Acceso y movilidad para personas con discapacidad",
    "6 elevadores de uso común",
    "2 elevadores de carga",
  ],
  seguridad: ["Circuito cerrado de videovigilancia", "Seguridad las 24 horas"],
};

const images = [
  "/assets/About.webp",
  "/assets/About2.webp",
  "/assets/About4.webp",
  "/assets/About5.webp",
  "/assets/About6.webp",
  "/assets/About7.webp",
  "/assets/About8.webp",
];

const About = () => {
  const [showImage, setShowImage] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  const handleClick = (index) => {
    setCurrentImage(index);
    setShowImage(true);
  };

  useEffect(() => {
    if (swiperRef.current) {
      swiperRef.current.params.navigation.prevEl = prevRef.current;
      swiperRef.current.params.navigation.nextEl = nextRef.current;
      swiperRef.current.navigation.init();
      swiperRef.current.navigation.update();
    }
  }, []);

  return (
    <section
      className="mx-auto md:px-10 p-4 md:p-6 shadow-md rounded-lg scroll-mt-20 md:mt-10"
      id="about"
    >
      <h1 className="text-4xl font-bold mb-4">Bienvenido a Central Toreo</h1>
      <p className="text-lg mb-6">
        Central Toreo se ubica sobre el Blvd. Agua Caliente, una de las
        vialidades más importantes y transitadas de Tijuana, en el emblemático
        terreno del antiguo Toreo. Este moderno centro de negocios representa
        una fusión entre historia, desarrollo urbano y funcionalidad.
      </p>
      <p className="text-lg mb-6">
        Con una infraestructura de primer nivel, Central Toreo alberga oficinas
        de distintos giros comerciales como salud, servicios administrativos,
        jurídicos, financieros, entre otros, creando un entorno empresarial
        diverso y colaborativo.
      </p>
      <div className="flex flex-col md:flex-row mt-6 gap-8">
        {/* Info */}
        <div className="flex-1 space-y-6">
          {/* Características */}
          <section>
            <h2 className="text-3xl font-bold mb-6">
              Características de Central Toreo
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <strong className="text-xl">Tipo de espacios:</strong>
                <li className="mt-2 ml-4 list-disc">
                  Oficinas administrativas, sector médico y giros comerciales
                  generales.
                </li>
              </div>
              <div>
                <strong className="text-xl">Antigüedad del edificio:</strong>
                <ul>
                  <li className="mt-2 ml-4 list-disc">
                    Desde marzo del 2023.{" "}
                  </li>
                </ul>
              </div>
              <div className="col-span-full">
                <strong className="text-xl">Distribución del complejo:</strong>
                <li className="mt-2 ml-4 list-disc">
                  14 niveles más planta baja.
                </li>
                <li className="mt-2 ml-4 list-disc">
                  5 sótanos de estacionamiento.
                </li>
              </div>
            </div>
          </section>

          <section className="block md:hidden">
            <div className="md:w-1/3">
              <Swiper
                modules={[Navigation, Pagination, Scrollbar, A11y]}
                onSwiper={(swiper) => (swiperRef.current = swiper)}
                scrollbar={{ draggable: window.innerWidth < 768 }}
                spaceBetween={20}
                slidesPerView={1}
                loop={window.innerWidth >= 768}
              >
                {images.map((img, index) => (
                  <SwiperSlide key={index}>
                    <img
                      src={img}
                      lazy="loading"
                      alt={`Edificio Central Toreo ${index + 1}`}
                      className="w-full md:w-auto rounded-lg shadow-md cursor-pointer"
                      onClick={() => handleClick(index)}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>

              <div className="flex justify-center items-center mt-4 space-x-4">
                <button
                  ref={prevRef}
                  className="p-2 rounded-full bg-yellow-400 bg-opacity-50 text-white hover:bg-opacity-80 transition-all"
                  aria-label="Imagen anterior"
                >
                  <FaArrowLeft />
                </button>
                <button
                  ref={nextRef}
                  className="p-2 rounded-full bg-yellow-400 bg-opacity-50 text-white hover:bg-opacity-80 transition-all"
                  aria-label="Siguiente imagen"
                >
                  <FaArrowRight />
                </button>
              </div>
            </div>
          </section>
          {/* Amenidades y Servicios */}
          <section>
            <h2 className="text-3xl font-bold mb-6">Amenidades y Servicios</h2>
            <div className="space-y-4">
              {[
                { label: "Estacionamiento", value: details.estacionamiento },
                { label: "Áreas comunes", value: details.areasComunes },
                { label: "Accesibilidad", value: details.accesibilidad },
                { label: "Seguridad", value: details.seguridad },
              ].map((section, idx) => (
                <div key={idx}>
                  <strong className="text-xl">{section.label}:</strong>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2 ml-4 list-disc list-inside">
                    {section.value.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Slider */}
        <div className="md:w-1/3 hidden md:block">
          <Swiper
            modules={[Navigation, Pagination, Scrollbar, A11y]}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            scrollbar={{ draggable: window.innerWidth < 768 }}
            spaceBetween={20}
            slidesPerView={1}
            loop={window.innerWidth >= 768}
          >
            {images.map((img, index) => (
              <SwiperSlide key={index}>
                <img
                  src={img}
                  lazy="loading"
                  alt={`Edificio Central Toreo ${index + 1}`}
                  className="w-full md:w-auto rounded-lg shadow-md cursor-pointer"
                  onClick={() => handleClick(index)}
                />
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="flex justify-center items-center mt-4 space-x-4">
            <button
              ref={prevRef}
              className="p-2 rounded-full bg-yellow-400 bg-opacity-50 text-white hover:bg-opacity-80 transition-all"
              aria-label="Imagen anterior"
            >
              <FaArrowLeft />
            </button>
            <button
              ref={nextRef}
              className="p-2 rounded-full bg-yellow-400 bg-opacity-50 text-white hover:bg-opacity-80 transition-all"
              aria-label="Siguiente imagen"
            >
              <FaArrowRight />
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showImage && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-80 z-50"
          onClick={() => setShowImage(false)}
        >
          <img
            src={images[currentImage]}
            alt={`Edificio Central Toreo ${currentImage}`}
            className="rounded-lg shadow-md max-w-full max-h-full"
          />
          <button
            className="absolute top-4 right-4 text-white text-4xl hover:text-yellow-500"
            onClick={() => setShowImage(false)}
          >
            &times;
          </button>
        </div>
      )}
    </section>
  );
};

export default About;
