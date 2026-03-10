import React from "react";
import { cardDetails2 } from "../../assets/cardDetails";
import Card from "../Card1/Card";

const Section1 = () => {
  return (
    <div className="bg-gradient-to-r from-[#96adf8] to-[#001c8d] min-h-screen">
      <h1 className="text-4xl font-bold py-20 text-center text-white">
        WHY AEH IS THE BEST CHOICE
      </h1>
      <div className="flex flex-wrap justify-center gap-10 px-8 pb-16">
        {cardDetails2.map((card, index) => (
          <Card key={index} title={card.title} img={card.img} dec={card.dec} />
        ))}
      </div>
    </div>
  );
};

export default Section1;
