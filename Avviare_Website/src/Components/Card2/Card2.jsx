import React from "react";

const Card2 = ({ title, dec, img, bg }) => {
  return (
    <div
      className="rounded-2xl  p-6 w-90 bg-white max-w-sm mx-auto transition-transform duration-300 hover:scale-95 "
      style={{
        backgroundImage: `url(${bg || "/assets/gradient.png"})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="flex justify-center mb-4">
        <img
          className="w-100 h-50 object-contain drop-shadow-md"
          src={img}
          alt={title}
        />
      </div>

      <div className="text-center">
        <h2 className="text-xl font-bold mb-10 text-blue-900">{title}</h2>
        <p className="text-sm mb-4 leading-relaxed">{dec}</p>

        <button className="border border-blue-900 px-4 py-1 rounded-md bg-blue-800 hover:30 transition text-white">
          Read More
        </button>
      </div>
    </div>
  );
};

export default Card2;