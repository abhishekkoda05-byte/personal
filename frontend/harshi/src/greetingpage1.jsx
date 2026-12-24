
import { useEffect, useRef } from "react"
import { useNavigate } from "react-router-dom"
import "./g1.css"
import song from  "./files/song1.mp3"

function Page1(){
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

  const handleEnter = () => {
    navigate("/Page2");
  };

    return (
      <div className="welcome-page page1">
        <audio ref={audioRef} src={song} loop />
        <div className="sky" aria-hidden="true">
          <span className="star s1"></span>
          <span className="star s2"></span>
          <span className="star s3"></span>
          <span className="star s4"></span>
          <span className="star s5"></span>
          <span className="star s6"></span>
          <span className="star s7"></span>
          <span className="star s8"></span>
          <span className="star s9"></span>
          <span className="star s10"></span>
          <span className="star s11"></span>
          <span className="star s12"></span>
          <span className="sparkle sp1"></span>
          <span className="sparkle sp2"></span>
          <span className="sparkle sp3"></span>
          <span className="sparkle sp4"></span>
          <span className="sparkle sp5"></span>
          <span className="sparkle sp6"></span>
          <span className="particle p1"></span>
          <span className="particle p2"></span>
          <span className="particle p3"></span>
          <span className="particle p4"></span>
          <span className="particle p5"></span>
          <span className="particle p6"></span>
          <span className="particle p7"></span>
          <span className="firework fw1"><span className="fw-burst"></span></span>
          <span className="firework fw2"><span className="fw-burst"></span></span>
          <span className="firework fw3"><span className="fw-burst"></span></span>
          <span className="firework fw4"><span className="fw-burst"></span></span>
          <span className="firework fw5"><span className="fw-burst"></span></span>
          <span className="firework fw6"><span className="fw-burst"></span></span>
        </div>

        <main className="welcome-card">
          <div className="photo-gallery">
            <div className="photo-frame">
              <img src="https://i.pinimg.com/736x/17/bf/0d/17bf0d75c7c80e074ef9f9daf0f686ee.jpg"
                width="150" className="welcome-photo" alt="Romantic New Year surprise" />
            </div>
            <div className="photo-frame photo-frame--small">
              <img src="https://s3.getstickerpack.com/storage/uploads/sticker-pack/flork-collection/sticker_3.png?55f0207bf43edbf654ce178aecb8700d&d=200x200"
                width="150" className="welcome-photo welcome-photo--sticker" alt="Cute flork sticker" />
            </div>
          </div>

          <button className="enter-btn" onClick={handleEnter}>
            <span className="btn-glow" aria-hidden="true"></span>
            <span className="btn-text">ikada nokkali Amma Haru</span>
          </button>
        </main>
  
      </div>
    
    )
}

export default Page1;