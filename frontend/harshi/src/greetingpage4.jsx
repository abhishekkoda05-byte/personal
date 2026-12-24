import { useEffect, useRef } from "react"
import {useNavigate } from "react-router-dom";
import "./g4.css";
import vedio1 from "./files/v1.mp4";
import vedio2 from "./files/v2.mp4";
import vedio3 from "./files/v3.mp4";
import us1 from "./files/us1.jpg";
import us2 from "./files/us2.jpg";
import us3 from "./files/us3.jpg";
import us4 from "./files/us4.jpg";
import us6 from "./files/us6.jpg";
import us7 from "./files/us7.jpg";
import song4 from "./files/song2.mp3"

function Page4() {
   const navigate = useNavigate();
   const audioRef = useRef(null);

   useEffect(() => {
      const audio = audioRef.current;
      if (audio) {
         audio.play().catch(error => {
            console.log("Audio playback failed:", error);
         });

         return () => {
            audio.pause();
            audio.currentTime = 0;
         };
      }
   }, []);

  const photos = [
    {
      src: us3,
      alt: "Memory photo 1",
      tilt: "tilt-left",
      caption: "Don't ask what happened here 😂 chocklate ki entha chesav..",
    },
    { src: us1, alt: "Memory photo 2", tilt: "tilt-right", caption: "- Angel Attitude boltheyyy...-. 😂" },
    { src: us2, alt: "Memory photo 3", tilt: "tilt-left-soft", caption: "We came, we played, we embarrassed ourselves by robbing each other klls.❤️" },
    { src: us4, alt: "Memory photo 4", tilt: "tilt-right-soft", caption: "Queen attitude, actually u are one..😭 chess nerpinchachu ga " },
    { src: us6, alt: "Memory photo 5", tilt: "tilt-left", caption: "Online 24/7, replies once in 24 hours. 💀 but thanks for the flower hehe, 90% reels, 10% actual conversation." },
    { src: us7, alt: "Memory photo 6", tilt: "tilt-right", caption: "see the cats just like us iam irrritating u and u dgaf..😭" },
  ];

  const videos = [
    { src: vedio1, tilt: "tilt-right-soft", caption: "Enemy ko maine damage kiya, credit isne leliya...💀, but pro player kalsi unte booyah 👑. " },
    { src: vedio2, tilt: "tilt-left-soft", caption: "- Booyah ke peeche asli chor.- Enemy se zyada apne teammate se danger hai." },
    { src: vedio3, tilt: "tilt-right", caption: "epudu ala navutu happy ga undu ba enjoy chey life ... with ur frnds and family .😂💞 " },
  ];

 
  return (
    <div className="g4-page">
      <audio ref={audioRef} src={song4} loop />
   
         <button onClick={() =>  navigate("/Page5")}>Dogs..</button>
      <div className="g4-decor g4-decor-heart g4-decor-heart-1" aria-hidden="true"></div>
      <div className="g4-decor g4-decor-heart g4-decor-heart-2" aria-hidden="true"></div>
      <div className="g4-decor g4-decor-star g4-decor-star-1" aria-hidden="true"></div>
      <div className="g4-decor g4-decor-star g4-decor-star-2" aria-hidden="true"></div>
      <div className="g4-decor g4-decor-sparkle g4-decor-sparkle-1" aria-hidden="true"></div>
      <div className="g4-decor g4-decor-sparkle g4-decor-sparkle-2" aria-hidden="true"></div>

      <header className="g4-header">
        <p className="g4-kicker">A little collection of us</p>
        <h1 className="g4-title">Our Scrapbook</h1>
        <p className="g4-subtitle">Moments worth keeping forever</p>
      </header>

      <main className="g4-scrapbook">
        {photos.map((photo, index) => (
          <figure
            key={`photo-${index + 1}`}
            className={`g4-card g4-card-photo ${photo.tilt}`}
          >
            <div className="g4-tape g4-tape-top" aria-hidden="true"></div>
            <div className="g4-media-wrap">
              <img
                src={photo.src}
                alt={photo.alt}
                className="g4-media"
                loading="lazy"
              />
            </div>
            <figcaption className="g4-caption" aria-label="Photo caption">
              {photo.caption && (
                <span className="g4-caption-text">{photo.caption}</span>
              )}
              <span className="g4-caption-line"></span>
              <span className="g4-caption-line"></span>
            </figcaption>
            <div className="g4-sticker g4-sticker-heart" aria-hidden="true">♥</div>
          </figure>
        ))}

        {videos.map((video, index) => (
          <figure
            key={`video-${index + 1}`}
            className={`g4-card g4-card-video ${video.tilt}`}
          >
            <div className="g4-tape g4-tape-corner" aria-hidden="true"></div>
            <div className="g4-media-wrap g4-video-wrap">
              <video
                className="g4-media g4-video"
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
              >
                <source src={video.src} type="video/mp4" />
              </video>
              <div className="g4-video-badge" aria-hidden="true">▶</div>
            </div>
            <figcaption className="g4-caption" aria-label="Video caption">
              {video.caption && (
                <span className="g4-caption-text">{video.caption}</span>
              )}
              <span className="g4-caption-line"></span>
              <span className="g4-caption-line"></span>
            </figcaption>
            <div className="g4-sticker g4-sticker-star" aria-hidden="true">✦</div>
          </figure>
        ))}
      </main>
    </div>
  );
}

export default Page4;
