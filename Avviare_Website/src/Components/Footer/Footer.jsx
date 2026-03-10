import React from 'react'
import { MdOutlinePhonelinkRing } from "react-icons/md"
import { IoIosMail } from "react-icons/io"
import { IoLocationSharp } from "react-icons/io5"

const Footer = () => {
  return (
    <footer className="bg-blue-950 text-white px-6 md:px-20 py-14">
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

        {/* LOGO + CONTACT */}
        <div>
          <img 
            src="https://www.avviareeducations.org/wp-content/uploads/2024/05/aviiare-logo-White-1.png" 
            alt="Avviare Logo"
            className="w-48 mb-6"
          />

          <a href="tel:01204151789" className="flex items-center gap-3 mb-4 hover:text-pink-400">
            <MdOutlinePhonelinkRing />
            0120-4151789
          </a>

          <a href="mailto:info@avviareeducations.org" className="flex items-center gap-3 mb-4 hover:text-pink-400">
            <IoIosMail />
            info@avviareeducations.org
          </a>

          <p className="flex items-center gap-3">
            <IoLocationSharp />
            C-56, A/20, Sector
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h2 className="text-xl font-semibold mb-5">Quick Links</h2>
          <ul className="space-y-3 text-gray-300">
            <li className="hover:text-white cursor-pointer">Alumni</li>
            <li className="hover:text-white cursor-pointer">Blog</li>
            <li className="hover:text-white cursor-pointer">Gallery</li>
            <li className="hover:text-white cursor-pointer">Privacy Policy</li>
          </ul>
        </div>

        {/* ABOUT */}
        <div>
          <h2 className="text-xl font-semibold mb-5">About Avviare</h2>
          <ul className="space-y-3 text-gray-300">
            <li className="hover:text-white cursor-pointer">About Us</li>
            <li className="hover:text-white cursor-pointer">Our Leadership</li>
            <li className="hover:text-white cursor-pointer">Academic Council</li>
            <li className="hover:text-white cursor-pointer">Affiliation</li>
            <li className="hover:text-white cursor-pointer">Letter</li>
          </ul>
        </div>

        {/* NEWSLETTER */}
        <div>
          <h2 className="text-xl font-semibold mb-4">
            Get Latest Updates
          </h2>

          <p className="text-gray-300 mb-5 text-sm">
            Subscribe to receive news & exclusive offers
          </p>

          <div className="flex">
            <input
              type="email"
              placeholder="Your email"
              className="px-4 py-2 rounded-l-lg text-black outline-none w-full bg-white"
            />
            <button className="bg-pink-600 px-4 rounded-r-lg hover:bg-pink-700">
              Subscribe
            </button>
          </div>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-white/20 mt-12 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Anshuman. All rights reserved.
      </div>

    </footer>
  )
}

export default Footer
