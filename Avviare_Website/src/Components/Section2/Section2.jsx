import React, { useRef } from 'react'
import Card3 from '../Card3/Card3'
import { images3 } from '../../assets/assests'
import { FaChevronLeft, FaChevronRight } from "react-icons/fa"

const Section2 = () => {

  const sliderRef = useRef(null)

  const slideLeft = () => {
    sliderRef.current.scrollBy({
      left: -350,
      behavior: "smooth"
    })
  }

  const slideRight = () => {
    sliderRef.current.scrollBy({
      left: 350,
      behavior: "smooth"
    })
  }

  return (
    <section className="w-full flex justify-center items-center bg-[#FCF1EA] p-10 px-6 relative">

      <div className="w-[70vw] relative">

        {/* LEFT BUTTON */}
        <button
          onClick={slideLeft}
          className="absolute left-[-50px] top-1/2 -translate-y-1/2 bg-white shadow-lg p-3 rounded-full hover:bg-blue-500 hover:text-white transition z-10"
        >
          <FaChevronLeft />
        </button>

        {/* RIGHT BUTTON */}
        <button
          onClick={slideRight}
          className="absolute right-[-50px] top-1/2 -translate-y-1/2 bg-white shadow-lg p-3 rounded-full hover:bg-blue-500 hover:text-white transition z-10"
        >
          <FaChevronRight />
        </button>

        {/* SLIDER */}
        <div
          ref={sliderRef}
          className="flex gap-10 overflow-x-auto scroll-smooth no-scrollbar py-6"
        >

          <Card3 images3={images3.img1} name="Dr. Aziz Qureshi"
            title="Former Governor of Uttar Pradesh"
            dec="AEH is committed to building brilliant futures and during my visit to this establishment, I had a chance to witness this work first-hand."
          />

          <Card3 images3={images3.img2} name="Anup Jalota"
            title="Indian Singer and Musician"
            dec="I was moved by AEH's commitment to holistic development. Don't feel like going. Call me again."
          />

          <Card3 images3={images3.img3} name="Vimla Batham"
            title="Former Member of Uttar Pradesh Legislative Assembly"
            dec="It is truly inspiring to see the AEH students' aspiration and passion."
          />

          <Card3 images3={images3.img4} name="Syed Shahnawaz Hussain"
            title="Former Minister of Industries of Bihar"
            dec="It is remarkable to have noted that AEH excellently prepares students for the kind of skills that they require in their life."
          />

          <Card3 images3={images3.img5} name="Divya Khosla Kumar"
            title="Indian Actress and Film Producer"
            dec="I really felt inspired to see Avviare Education System cares for such aspects in the community such as embracing creativity and talents among the youngsters."
          />

          <Card3 images3={images3.img6} name="Suresh Wadkar"
            title="Indian Playback Singer"
            dec="I must appreciate the AEH panel for doing such an exquisite job of embedding the traditions of the region in modern education."
          />

          <Card3 images3={images3.img7} name="Ramdas Athawale"
            title="Minister of State for Social Justice"
            dec="I really loved the fact that at AEH, everyone is welcomed, and all students get an opportunity to be empowered in their ways and by that, I found the atmosphere inspiring."
          />

          <Card3 images3={images3.img8} name="Dr. Neeraj Sharma"
            title="Honorary Consul General of Palau"
            dec="What I must appreciate about Avviare is that you guys are preparing the students from a global perspective enabling them to excel in the international market."
          />

          <Card3 images3={images3.img9} name="Dr. Mahesh Sharma"
            title="Member of Lok Sabha"
            dec="Promisingly, Avviare is preparing future leaders with distinctions. I experienced memorable marking moments."
          />

          <Card3 images3={images3.img10} name="Yogesh Lakhani"
            title="Film Actor"
            dec="I was quite impressed to see how AEH encourages students to be creative and prepare them for the booming future."
          />

        </div>
      </div>
    </section>
  )
}

export default Section2
