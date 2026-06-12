import React, { useState } from "react";
import { FaMapMarkerAlt } from "react-icons/fa";

const Ubicacion = () => {
  const [isMapLoaded, setIsMapLoaded] = useState(false);

  return (
    <section className="p-4 md:p-8 scroll-mt-20" id="ubicacion">
      <div className="text-start mb-8">
        <h2 className="text-4xl font-bold text-white mb-4">
          Nuestra Ubicación
        </h2>
      </div>

      <div>
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
          <div className="relative">
            {!isMapLoaded && (
              <div className="absolute inset-0 bg-gray-100 flex items-center justify-center z-10">
                <div className="text-center">
                  <FaMapMarkerAlt className="text-4xl text-blue-600 animate-pulse mb-3 mx-auto" />
                  <p className="text-gray-600">Cargando mapa...</p>
                </div>
              </div>
            )}

            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3364.3040717334384!2d-117.02132732424465!3d32.51802489717655!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80d949995a4d9771%3A0x637571a5273887c4!2sCENTRAL%20TOREO!5e0!3m2!1ses!2smx!4v1724804412810!5m2!1ses!2smx"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación de Central Toreo en Google Maps"
              onLoad={() => setIsMapLoaded(true)}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Ubicacion;
