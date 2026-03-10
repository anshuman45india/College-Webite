import React from 'react';

const Card = (props) => {
  return (
    <div className="bg-[#f5e1c1] rounded-2xl w-90 shadow-md p-6 flex flex-col items-start border border-gray-200 hover:shadow-lg transition-shadow duration-300">
      {/* Icon */}
      <div className="flex justify-center mb-4">
        <img src={props.img} alt={props.title || 'icon'} className="w-14 h-14" />
      </div>

      {/* Content */}
      <div>
        <h2 className="text-xl font-semibold text-gray-800 mb-2">{props.title}</h2>
        <p className="text-gray-700 leading-relaxed">{props.dec}</p>
      </div>
    </div>
  );
};

export default Card;
