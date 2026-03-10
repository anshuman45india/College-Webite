import React from "react";
import { FaCaretDown } from "react-icons/fa";

const Header = () => {
  return (
    <>
      <div className="flex justify-between items-center p-5 ml-4 mr-4">
        <div>
          <img
            className="h-22 w-50"
            src="https://www.avviareeducations.org/wp-content/uploads/2024/06/aviiare-logo-P-1.png"
            alt=""
          />
        </div>
        <div className=" flex items-center text-xl gap-4">
          <div>Home</div>
          <div className="flex items-center">
            About
            <FaCaretDown />
          </div>
          <div className="flex items-center">
            Admission
            <FaCaretDown />
          </div>
          <div>Our Infrastructure</div>
          <div className="flex items-center">
            Placements
            <FaCaretDown />
          </div>
          <div className="flex items-center">
            contact
            <FaCaretDown />
          </div>
          <button className="bg-orange-400 px-4 py-3 rounded-lg">
            Admission Open
          </button>
        </div>
      </div>
    </>
  );
};

export default Header;
