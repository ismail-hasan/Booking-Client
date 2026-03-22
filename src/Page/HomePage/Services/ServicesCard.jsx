import React from "react";

const ServicesCard = ({ service }) => {
      const { icon, title, description } = service;

      return (
            <div className="card bg-base-100 shadow-lg p-6 text-center transition-all duration-300 hover:bg-blue-500 hover:text-white cursor-pointer flex flex-col items-center justify-center">

                  {/* Icon */}
                  <div className="text-5xl mb-4">
                        {icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold mb-3">
                        {title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm opacity-80">
                        {description}
                  </p>

            </div>
      );
};

export default ServicesCard;