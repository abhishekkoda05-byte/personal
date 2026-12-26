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




function SittingPuppy({ className }) {
  return (
    <svg className={className} viewBox="0 0 140 150" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M104 112 C128 104 132 82 118 78" fill="none" stroke="#e6c3b2" strokeWidth="10" strokeLinecap="round" />
      <ellipse cx="70" cy="108" rx="38" ry="34" fill="#fff4e8" stroke="#e3bfb0" strokeWidth="2.5" />
      <ellipse cx="52" cy="136" rx="13" ry="9" fill="#fff4e8" stroke="#e3bfb0" strokeWidth="2.5" />
      <ellipse cx="88" cy="136" rx="13" ry="9" fill="#fff4e8" stroke="#e3bfb0" strokeWidth="2.5" />
      <path d="M48 84 Q70 96 92 84" fill="none" stroke="#f0adc4" strokeWidth="6" strokeLinecap="round" />
      <circle cx="70" cy="93" r="5" fill="#f6d07e" stroke="#dfb45b" strokeWidth="1.5" />
      <ellipse cx="34" cy="54" rx="15" ry="30" transform="rotate(-16 34 54)" fill="#dec3ef" stroke="#c5a3dc" strokeWidth="2.5" />
      <ellipse cx="106" cy="54" rx="15" ry="30" transform="rotate(16 106 54)" fill="#dec3ef" stroke="#c5a3dc" strokeWidth="2.5" />
      <ellipse cx="70" cy="54" rx="38" ry="34" fill="#fff8f1" stroke="#e3bfb0" strokeWidth="2.5" />
      <ellipse cx="46" cy="62" rx="8" ry="5" fill="#f8c4d5" />
      <ellipse cx="94" cy="62" rx="8" ry="5" fill="#f8c4d5" />
      <circle cx="56" cy="50" r="4.5" fill="#6b4a58" />
      <circle cx="84" cy="50" r="4.5" fill="#6b4a58" />
      <circle cx="57.5" cy="48.5" r="1.5" fill="#fff" />
      <circle cx="85.5" cy="48.5" r="1.5" fill="#fff" />
      <ellipse cx="70" cy="66" rx="14" ry="10" fill="#fffdfb" />
      <ellipse cx="70" cy="61" rx="5" ry="3.5" fill="#6b4a58" />
      <path d="M70 64 v4 M70 68 q-5 6 -9 1 M70 68 q5 6 9 1" fill="none" stroke="#6b4a58" strokeWidth="2" strokeLinecap="round" />
      <path d="M66 72 q4 10 8 0 z" fill="#f3a2ba" />
    </svg>
  );
}

function PuppyFace({ className }) {
  return (
    <svg className={className} viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="24" cy="54" rx="13" ry="24" transform="rotate(-16 24 54)" fill="#e4c7f0" stroke="#c9a6dc" strokeWidth="2" />
      <ellipse cx="96" cy="54" rx="13" ry="24" transform="rotate(16 96 54)" fill="#e4c7f0" stroke="#c9a6dc" strokeWidth="2" />
      <ellipse cx="60" cy="52" rx="36" ry="32" fill="#fff6ee" stroke="#e3c3b6" strokeWidth="2.5" />
      <ellipse cx="42" cy="60" rx="8" ry="5" fill="#f8c4d5" />
      <ellipse cx="78" cy="60" rx="8" ry="5" fill="#f8c4d5" />
      <path d="M42 48 q6 -7 12 0" fill="none" stroke="#6b4a58" strokeWidth="3" strokeLinecap="round" />
      <path d="M66 48 q6 -7 12 0" fill="none" stroke="#6b4a58" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="60" cy="62" rx="5" ry="3.5" fill="#6b4a58" />
      <path d="M60 65 v3 M60 68 q-4 4 -8 1 M60 68 q4 4 8 1" fill="none" stroke="#6b4a58" strokeWidth="2" strokeLinecap="round" />
      <path d="M56 70 q4 8 8 0 z" fill="#f4a4bc" />
      <path d="M96 16 l2.5 -5 2.5 5 5 2.5 -5 2.5 -2.5 5 -2.5 -5 -5 -2.5 z" fill="#f0b8cd" />
    </svg>
  );
}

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

useEffect(() => {
    const audio = s2Ref.current;
    if (!audio) return;

    let cancelled = false;
    const interactionEvents = ["pointerdown", "keydown", "touchstart", "click"];

    const startPlayback = () => {
        if (cancelled || !audio.paused) return;
        try {
            const result = audio.play();
            if (result && typeof result.catch === "function") {
                result.catch((error) => {
                    console.log("Audio playback failed:", error);
                });
            }
        } catch (error) {
            console.log("Audio playback failed:", error);
        }
    };

    const handleFirstInteraction = () => {
        const surpriseAudio = Ref.current;
        if (surpriseAudio && !surpriseAudio.paused) return;
        startPlayback();
    };

    const removeInteractionListeners = () => {
        interactionEvents.forEach((event) =>
            document.removeEventListener(event, handleFirstInteraction)
        );
    };

    const handlePlay = () => {
        removeInteractionListeners();
    };

    const handleError = () => {
        console.log("Audio loading failed:", audio.error);
    };

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("error", handleError);
    interactionEvents.forEach((event) =>
        document.addEventListener(event, handleFirstInteraction, { passive: true })
    );
    startPlayback();

    return () => {
        cancelled = true;
        removeInteractionListeners();
        audio.removeEventListener("play", handlePlay);
        audio.removeEventListener("error", handleError);
        audio.pause();
        try {
            audio.currentTime = 0;
        } catch (error) {
            console.log("Audio reset failed:", error);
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
        <div className="g5-decor g5-decor-paw g5-decor-paw-1" aria-hidden="true"></div>
        <div className="g5-decor g5-decor-paw g5-decor-paw-2" aria-hidden="true"></div>
        <div className="g5-decor g5-decor-paw g5-decor-paw-3" aria-hidden="true"></div>
        <div className="g5-decor g5-decor-bone g5-decor-bone-1" aria-hidden="true"></div>
        <div className="g5-decor g5-decor-bone g5-decor-bone-2" aria-hidden="true"></div>
        <div className="g5-stamp g5-stamp-1" aria-hidden="true"><span>PAW<br />MAIL</span></div>
        <div className="g5-stamp g5-stamp-2" aria-hidden="true"><span>GOOD<br />DOG</span></div>
        <div className="g5-album-tab" aria-hidden="true">Vol. V · Furry Friends</div>
        <SittingPuppy className="g5-puppy g5-puppy-1" />
        <PuppyFace className="g5-puppy g5-puppy-2" />
        <SittingPuppy className="g5-puppy g5-puppy-3" />
        <div className="g5-puppy-photo" aria-hidden="true"><img src={dog1} alt="" /></div>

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
        <audio ref={s2Ref} src={s2} loop hidden preload="auto" />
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
