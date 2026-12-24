import { useRef, useEffect, useState } from "react";
import { useNavigate  } from "react-router-dom";
import "./g5.css";
import d1 from "./files/d1.mp4";
import d2 from "./files/d2.mp4";
import d3 from "./files/d3.jpg";
import d4 from "./files/d4.jpg";
import image from "./files/us5.jpg"
import song from "./files/s1.mp3"
import s2 from "./files/s2.mp3"
import v4 from "./files/v4.mp4"
import v5 from "./files/v5.mp4"
import v6 from "./files/v6.mp4"
import v7 from "./files/v7.mp4"
import dog1 from "./files/dog1.jpeg"




function Page5(){
    const navigate = useNavigate();
const Ref = useRef(null);
const s2Ref = useRef(null);
const [ isOpen, setisOpen ] = useState(false);

useEffect(() => {
    const audio = Ref.current;
    return () => {
        if (audio) {
            audio.pause();
            audio.currentTime = 0;
        }
    };
}, []);

useEffect(() => {
    const s1Audio = Ref.current;
    const s2Audio = s2Ref.current;
    const pauseS2 = () => {
        if (s2Audio) {
            s2Audio.pause();
        }
    };
    const pauseS1 = () => {
        if (s1Audio) {
            s1Audio.pause();
        }
    };

    if (s1Audio) {
        s1Audio.addEventListener("play", pauseS2);
    }
    if (s2Audio) {
        s2Audio.addEventListener("play", pauseS1);
    }

    return () => {
        if (s1Audio) {
            s1Audio.removeEventListener("play", pauseS2);
        }
        if (s2Audio) {
            s2Audio.removeEventListener("play", pauseS1);
            s2Audio.pause();
            s2Audio.currentTime = 0;
        }
    };
}, []);


  const memories = [
    { type: "video", src: d1, tilt: "g5-tilt-right-soft" },
    { type: "video", src: d2, tilt: "g5-tilt-left-soft" },
    { type: "video", src: v4, tilt: "g5-tilt-right-soft", fill: true, controls: false },
    { type: "video", src: v5, tilt: "g5-tilt-left-soft", fill: true, controls: false },
    { type: "video", src: v6, tilt: "g5-tilt-right-soft", fill: true, controls: false },
    { type: "video", src: v7, tilt: "g5-tilt-left-soft", fill: true, controls: false },
     { type: "photo", src: d3, alt: "Scrapbook memory photo 1", tilt: "g5-tilt-left" },
    { type: "photo", src: d4, alt: "Scrapbook memory photo 2", tilt: "g5-tilt-right" },
    { type: "photo", src: dog1, alt: "Scrapbook dog photo 1", tilt: "g5-tilt-right-soft", fill: true, dog: "g5-dog1-photo" },
    
  ];

    return (
      <div className="g5-page">
        <audio ref={Ref} src={song} loop />
            <div className="g5-gift-trigger" onClick={() => {
        setisOpen(true);
        const audio = Ref.current;
        if (audio && audio.paused) {
            audio.play().catch(error => {
                console.log("Audio playback failed:", error);
            });
        }
        }}>
        <span className="g5-gift-emoji" aria-hidden="true">🎁</span>
        <span>Tap <br /> For <br /> surprise</span>
        </div>
        <div className="g5-decor g5-decor-heart g5-decor-heart-1" aria-hidden="true"></div>
        <div className="g5-decor g5-decor-heart g5-decor-heart-2" aria-hidden="true"></div>
        <div className="g5-decor g5-decor-star g5-decor-star-1" aria-hidden="true"></div>
        <div className="g5-decor g5-decor-star g5-decor-star-2" aria-hidden="true"></div>
        <div className="g5-decor g5-decor-sparkle g5-decor-sparkle-1" aria-hidden="true"></div>
        <div className="g5-decor g5-decor-sparkle g5-decor-sparkle-2" aria-hidden="true"></div>

        <header className="g5-header">
          <p className="g5-kicker">A little collection of ur </p>
          <h1 className="g5-title">Fav Pet</h1>
          <p className="g5-subtitle">Actually nuv pedthe inka add chedunu but nak petav ga..</p>
        </header>

        <main className="g5-scrapbook">
          {memories.map((memory, index) =>
            memory.type === "photo" ? (
              <figure
                key={`photo-${index + 1}`}
                className={`g5-card ${memory.fill ? "g5-card-video g5-card-video-fill" : "g5-card-photo"} ${memory.tilt}`}
              >
                <div className={`g5-tape ${memory.fill ? "g5-tape-corner" : "g5-tape-top"}`} aria-hidden="true"></div>
                <div className={`g5-media-wrap${memory.fill ? " g5-video-wrap" : ""}${memory.dog ? " g5-dog-photo-wrap" : ""}`}>
                  <img
                    src={memory.src}
                    alt={memory.alt}
                    className={`g5-media${memory.dog ? ` g5-dog-photo ${memory.dog}` : memory.fill ? " g5-video" : ""}`}
                    loading="lazy"
                  />
                </div>
                <div className={`g5-sticker ${memory.fill ? "g5-sticker-star" : "g5-sticker-heart"}`} aria-hidden="true">{memory.fill ? "✦" : "♥"}</div>
              </figure>
            ) : (
              <figure
                key={`video-${index + 1}`}
                className={`g5-card g5-card-video ${memory.fill ? "g5-card-video-fill" : ""} ${memory.tilt}`}
              >
                <div className="g5-tape g5-tape-corner" aria-hidden="true"></div>
                <div className="g5-media-wrap g5-video-wrap">
                  <video
                    className="g5-media g5-video"
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                  >
                    <source src={memory.src} type="video/mp4" />
                  </video>
                </div>
                <div className="g5-sticker g5-sticker-star" aria-hidden="true">✦</div>
              </figure>
            )
          )}
        </main>
        <audio
          ref={s2Ref}
          src={s2}
          loop
          controls
          style={{ display: "block", width: "min(260px, 80vw)", height: "36px", margin: "0 auto 24px" }}
        />
        {isOpen && (
          <div className="g5-surprise-overlay">
            <div className="g5-surprise-card">
                <button className="g5-surprise-close" onClick={() => navigate(-1)}>×</button>
              <img className="g5-surprise-img" src={image} alt="Surprise" />
              <h3 className="g5-surprise-message">Surprise... Na dagara dachedam ane .muhahaha😂😂❤️🥹 chala bagunav epudu alane navutu undu ...</h3>
            </div>
          </div>
        ) }
      </div>
    )
}

export default Page5;
