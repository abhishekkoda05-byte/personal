import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom"
import song1 from "./files/song3.mp3"
import song4 from "./files/song2.mp3"
import song from "./files/song1.mp3"
import "./app.css";
import "./g3.css";

function Page2() {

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

  function handle(){
    navigate("/Page3")
  }
  function handle2(){
    navigate("/Page4")
  }


  return (

    <div className="welcome-page page2">
      <audio ref={audioRef} src={song} loop data-next-song={song1} data-alt-song={song4} />
      
      <button className="review-btn" onClick={handle}>
        Small Message Kali unte chaduv <br/>2026 na review
      </button>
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
        <span className="sparkle sp1"></span>
        <span className="sparkle sp2"></span>
        <span className="sparkle sp3"></span>
        <span className="sparkle sp4"></span>
        <span className="sparkle sp5"></span>
        <span className="particle p1"></span>
        <span className="particle p2"></span>
        <span className="particle p3"></span>
        <span className="particle p4"></span>
        <span className="particle p5"></span>
        <span className="particle p6"></span>
        <span className="firework fw1"><span className="fw-burst"></span></span>
        <span className="firework fw2"><span className="fw-burst"></span></span>
        <span className="firework fw3"><span className="fw-burst"></span></span>
        <span className="firework fw4"><span className="fw-burst"></span></span>
        <span className="firework fw5"><span className="fw-burst"></span></span>
        <span className="firework fw6"><span className="fw-burst"></span></span>
      </div>

      <main className="welcome-card">
        <h1 className="welcome-title">
          <span className="title-line">HAPPY NEW YEAR</span>
          <span className="title-line title-name">HARSHEE <span className="heart"></span></span>
        </h1>
        <p className="nickname">(Sweety Little ungreatful lovely Potatoo 🥔)</p>

        <div className="photo-frame">
          <img
            src="https://i.pinimg.com/736x/c0/99/42/c099426ccd27ba20d290eae01a819fc2.jpg"
            alt="Harshi"
            className="welcome-photo"
          />
        </div>
         <button   className="next-page-btn" onClick={handle2}>Next Page Ki podama Haru..</button>
      </main>
     
    </div>
  );
}

export default Page2;
