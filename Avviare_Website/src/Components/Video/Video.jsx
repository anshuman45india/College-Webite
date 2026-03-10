import React from "react";

const Video = () => {
  return (
    <>
      <video
        src="https://www.avviareeducations.org/wp-content/uploads/2025/05/Clg-Promo.mp4"
        autoPlay
        muted
        loop
        playsInline
        controls
        className="w-full h-auto rounded-2xl shadow-lg"
      ></video>
    </>
  );
};

export default Video;
