import React from "react";

const About = () => {
  return (
    <>
      <div className="wrapper flex flex-col lg:flex-row justify-center py-20 px-10 bg-white">
        {/* Left Section */}
        <div className="left lg:w-1/2 text-left hyphens-auto break-words pr-10">
          <h1 className="text-3xl lg:text-3xl font-bold text-blue-900 mb-6">
            ABOUT AVVIARE EDUCATIONAL HUB
          </h1>

          <p className="text-lg leading-relaxed text-gray-700">
            Avviare Educational Hub, situated in the Heart of Noida, is a place
            where top-notch education meets affordability! Since 2013, we've
            empowered over 12,000 students through our diverse undergraduate and
            postgraduate courses, diploma programs, and professional development
            courses, led by experienced faculty from both academia and industry.
          </p>

          <p className="text-lg leading-relaxed text-gray-700 mt-6">
            Our cutting-edge facilities, technology, and teaching methods ensure
            our students are prepared for today's competitive job market. Our
            seasoned faculty, robust infrastructure, and comprehensive courses
            are designed to support you every step of the way. We're committed
            to accessibility, offering scholarships, financial aid, and flexible
            payment plans. Join our inclusive learning community and unlock your
            potential today!
          </p>

          <button className="mt-6 bg-blue-900 text-white px-6 py-3 rounded-md font-semibold hover:bg-blue-800 transition">
            Read More
          </button>
        </div>

        {/* Right Section */}
        <div className="right lg:w-[40%] w-full mt-10 lg:mt-0">
          {/* Top Banner */}
          <div className="flex items-center gap-4 bg-blue-50 shadow-md rounded-md p-4 mb-6">
            <img
              src="https://www.avviareeducations.org/wp-content/uploads/2024/07/academic-1.png"
              alt="icon"
              className="w-10 h-10"
            />
            <h2 className="font-semibold text-gray-800 text-sm sm:text-base">
              CELEBRATING 12 YEARS OF ACADEMIC EXCELLENCE & GROWTH
            </h2>
          </div>

          {/* Admission Form */}
          <div className="bg-white shadow-2xl rounded-md p-8">
            <div className="flex items-center gap-4 mb-6">
              <img
                src="https://www.avviareeducations.org/wp-content/uploads/2024/05/Mask-group-1.png"
                alt="logo"
                className="w-12 h-12"
              />
              <h3 className="text-xl font-semibold text-blue-900">
                ADMISSIONS OPEN{" "}
                <span className="font-normal text-gray-700">
                  FOR 2025–26 SESSION
                </span>
                <br />
                <span className="text-blue-800 font-bold">Register Now!!</span>
              </h3>
            </div>

            <form className="flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="text"
                  placeholder="Name*"
                  className="border rounded-md px-4 py-2 w-full outline-none"
                  required
                />
                <input
                  type="tel"
                  placeholder="Mobile Number*"
                  className="border rounded-md px-4 py-2 w-full outline-none"
                  required
                />
              </div>

              <input
                type="email"
                placeholder="Email*"
                className="border rounded-md px-4 py-2 w-full outline-none"
                required
              />

              <div className="flex flex-col sm:flex-row gap-4">
                <select
                  name="Course"
                  className="border rounded-md px-4 py-2 w-full outline-none"
                  required
                >
                  <option value="">Course*</option>
                  <option value="BCA">BCA</option>
                  <option value="MCA">MCA</option>
                  <option value="BBA">BBA</option>
                  <option value="MBA">MBA</option>
                  <option value="B.COM">B.COM</option>
                  <option value="M.COM">M.COM</option>
                  <option value="DJMC">DJMC</option>
                  <option value="BJMC">BJMC</option>
                  <option value="MJMC">MJMC</option>
                  <option value="BA.LLB">BA.LLB</option>
                  <option value="LLB">LLB</option>
                  <option value="BA">BA</option>
                  <option value="MA">MA</option>
                  <option value="B.ED">B.ED</option>
                  <option value="B.PHARMA">B.PHARMA</option>
                  <option value="B.SC">B.SC</option>
                  <option value="M.SC">M.SC</option>
                </select>

                <input
                  type="text"
                  placeholder="City*"
                  className="border rounded-md px-4 py-2 w-full outline-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="mt-4 bg-green-500 text-white font-semibold py-3 rounded-md hover:bg-green-600 transition"
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default About;
