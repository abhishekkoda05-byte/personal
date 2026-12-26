import "./g3.css";
import song from "./files/song3.mp3";
import { useRef, useEffect } from "react";

const butterflies = [
  { x: "3%", y: "5%", size: 32, color: "#c9a6ff", accent: "#e9d8ff", duration: "38s", delay: "-6s", flap: "1.05s", range: "150px", motion: "a", opacity: 0.72 },
  { x: "16%", y: "14%", size: 22, color: "#f0b8d6", accent: "#ffe0ee", duration: "46s", delay: "-21s", flap: "1.28s", range: "120px", motion: "b", opacity: 0.62 },
  { x: "29%", y: "3%", size: 40, color: "#b491f0", accent: "#e4d4ff", duration: "54s", delay: "-34s", flap: "0.92s", range: "180px", motion: "c", opacity: 0.68 },
  { x: "44%", y: "11%", size: 26, color: "#d8b4ff", accent: "#f4e6ff", duration: "33s", delay: "-12s", flap: "1.18s", range: "130px", motion: "d", opacity: 0.74 },
  { x: "58%", y: "6%", size: 34, color: "#f3b4d0", accent: "#ffe4f0", duration: "49s", delay: "-29s", flap: "1.02s", range: "165px", motion: "a", opacity: 0.6 },
  { x: "72%", y: "16%", size: 20, color: "#c4a2f5", accent: "#eadcff", duration: "41s", delay: "-17s", flap: "1.34s", range: "115px", motion: "b", opacity: 0.7 },
  { x: "86%", y: "8%", size: 38, color: "#e5b6e8", accent: "#fbe4ff", duration: "57s", delay: "-44s", flap: "0.96s", range: "190px", motion: "c", opacity: 0.64 },
  { x: "8%", y: "32%", size: 28, color: "#d5b2ff", accent: "#f2e6ff", duration: "44s", delay: "-9s", flap: "1.14s", range: "145px", motion: "d", opacity: 0.68 },
  { x: "24%", y: "39%", size: 18, color: "#f2bad8", accent: "#ffe8f3", duration: "31s", delay: "-25s", flap: "1.42s", range: "105px", motion: "a", opacity: 0.58 },
  { x: "47%", y: "35%", size: 36, color: "#b894ef", accent: "#e6d7ff", duration: "52s", delay: "-39s", flap: "1.0s", range: "175px", motion: "b", opacity: 0.66 },
  { x: "66%", y: "44%", size: 24, color: "#e9b9dd", accent: "#ffe8f6", duration: "37s", delay: "-14s", flap: "1.22s", range: "135px", motion: "c", opacity: 0.72 },
  { x: "90%", y: "37%", size: 30, color: "#c9a4fa", accent: "#ecddff", duration: "48s", delay: "-32s", flap: "1.1s", range: "155px", motion: "d", opacity: 0.62 },
  { x: "5%", y: "62%", size: 22, color: "#f0b8d6", accent: "#ffe2ef", duration: "43s", delay: "-20s", flap: "1.3s", range: "120px", motion: "b", opacity: 0.65 },
  { x: "21%", y: "71%", size: 34, color: "#b790f0", accent: "#e8d9ff", duration: "56s", delay: "-47s", flap: "0.98s", range: "185px", motion: "a", opacity: 0.6 },
  { x: "39%", y: "65%", size: 20, color: "#e2b6eb", accent: "#fae5ff", duration: "35s", delay: "-11s", flap: "1.38s", range: "110px", motion: "d", opacity: 0.7 },
  { x: "57%", y: "74%", size: 32, color: "#d2afff", accent: "#f1e6ff", duration: "51s", delay: "-36s", flap: "1.06s", range: "170px", motion: "c", opacity: 0.64 },
  { x: "77%", y: "68%", size: 26, color: "#f2b8d4", accent: "#ffe5f0", duration: "40s", delay: "-27s", flap: "1.16s", range: "140px", motion: "a", opacity: 0.68 },
  { x: "92%", y: "82%", size: 18, color: "#c3a0f5", accent: "#e9dbff", duration: "45s", delay: "-4s", flap: "1.32s", range: "125px", motion: "b", opacity: 0.58 },
];

function Butterfly({ config }) {
  return (
    <span
      className={`g3-butterfly g3-butterfly-motion-${config.motion}`}
      style={{
        "--bf-x": config.x,
        "--bf-y": config.y,
        "--bf-size": `${config.size}px`,
        "--bf-color": config.color,
        "--bf-accent": config.accent,
        "--bf-duration": config.duration,
        "--bf-delay": config.delay,
        "--bf-flap": config.flap,
        "--bf-range": config.range,
        "--bf-opacity": config.opacity,
      }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 56" xmlns="http://www.w3.org/2000/svg">
        <g className="g3-bf-wing g3-bf-wing-left">
          <path d="M31 27 C18 6 3 8 6 24 C8 33 20 34 31 30 Z" fill="var(--bf-color)" />
          <path d="M30 30 C16 32 10 42 17 49 C24 54 30 44 31 34 Z" fill="var(--bf-accent)" opacity="0.85" />
          <circle cx="16" cy="20" r="2.6" fill="#fff6ff" opacity="0.7" />
        </g>
        <g className="g3-bf-wing g3-bf-wing-right">
          <path d="M33 27 C46 6 61 8 58 24 C56 33 44 34 33 30 Z" fill="var(--bf-color)" />
          <path d="M34 30 C48 32 54 42 47 49 C40 54 34 44 33 34 Z" fill="var(--bf-accent)" opacity="0.85" />
          <circle cx="48" cy="20" r="2.6" fill="#fff6ff" opacity="0.7" />
        </g>
        <ellipse cx="32" cy="31" rx="2.2" ry="12" fill="#f7ecff" opacity="0.9" />
        <path d="M31 20 Q27 13 24 12 M33 20 Q37 13 40 12" fill="none" stroke="#f7ecff" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    </span>
  );
}

function Page3(){
   const Ref = useRef(null);
   const timelineRef = useRef(null);
   useEffect(() => {
      const audio = Ref.current;
      if (audio) {
         audio.play().catch(error => {
            console.log("Audio playback failed:", error);
         });

         return () => {
            audio.pause();
            audio.currentTime = 0;
         };
      }
   }, [])

   useEffect(() => {
      const cards = timelineRef.current?.querySelectorAll(".g3-memory-card");
      if (!cards || !cards.length) return;

      const revealAll = () => cards.forEach((card) => card.classList.add("g3-memory-visible"));
      if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
         revealAll();
         return;
      }

      const observer = new IntersectionObserver(
         (entries) => {
            entries.forEach((entry) => {
               if (entry.isIntersecting) {
                  entry.target.classList.add("g3-memory-visible");
                  observer.unobserve(entry.target);
               }
            });
         },
         { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
      );

      cards.forEach((card) => observer.observe(card));
      return () => observer.disconnect();
   }, []);

return (
    // para-1
    <div className="g3-page">
      <audio ref={Ref} src={song} loop />
      <div className="g3-galaxy" aria-hidden="true">
        <div className="g3-nebula g3-nebula-a"></div>
        <div className="g3-nebula g3-nebula-b"></div>
        <div className="g3-nebula g3-nebula-c"></div>
        <div className="g3-milkyway"></div>
        <div className="g3-starfield g3-starfield-sm"></div>
        <div className="g3-starfield g3-starfield-md"></div>
        <div className="g3-starfield g3-starfield-lg"></div>
        <div className="g3-glow g3-glow-pink"></div>
        <div className="g3-glow g3-glow-violet"></div>
        <div className="g3-shooting-stars">
          <span className="g3-shooting-star g3-shooting-star-1"></span>
          <span className="g3-shooting-star g3-shooting-star-2"></span>
          <span className="g3-shooting-star g3-shooting-star-3"></span>
        </div>
        <div className="g3-dust">
          <span className="g3-dust-particle g3-dust-particle-1"></span>
          <span className="g3-dust-particle g3-dust-particle-2"></span>
          <span className="g3-dust-particle g3-dust-particle-3"></span>
          <span className="g3-dust-particle g3-dust-particle-4"></span>
          <span className="g3-dust-particle g3-dust-particle-5"></span>
          <span className="g3-dust-particle g3-dust-particle-6"></span>
          <span className="g3-dust-particle g3-dust-particle-7"></span>
          <span className="g3-dust-particle g3-dust-particle-8"></span>
          <span className="g3-dust-particle g3-dust-particle-9"></span>
          <span className="g3-dust-particle g3-dust-particle-10"></span>
          <span className="g3-dust-particle g3-dust-particle-11"></span>
          <span className="g3-dust-particle g3-dust-particle-12"></span>
        </div>
        <div className="g3-butterflies">
          {butterflies.map((config, index) => (
            <Butterfly key={`bf-${index + 1}`} config={config} />
          ))}
        </div>
      </div>

      <div className="g3-timeline" ref={timelineRef}>
        <div className="g3-timeline-line" aria-hidden="true"></div>

        <article className="g3-memory-card">
          <span className="g3-memory-node" aria-hidden="true"></span>
          <p className="g3-memory-text">
            Hii Harshini <img src="https://i.pinimg.com/736x/3a/f1/01/3af101913f8a552032e1171410a7f658.jpg" width="50"/>..... First Happy New Year
             <img src="https://i.pinimg.com/736x/96/83/07/9683070a408adadc1127587a40dd9d47.jpg" />
            .  Where should I start ahhhh ok let's go back to 2026 telugu comfortable ok .. <img src="https://i.pinimg.com/736x/57/ff/7c/57ff7c1f7927a8c34b3728557f1c8831.jpg" width="50"/>
             . <span className="g3-highlight">Oka year lo 365 days Andulo 330 days netho godava padanike ayipoyay</span> <img src="https://i.pinimg.com/736x/74/78/ba/7478bad98456c6458c780c14a3b6c940.jpg" width="50"/>
              .. sagam rojlu matladukokanda jan lo bane matladav 
             nak ba gurtu Apudu late night chats ratri gn petakunda padkomu marchipothe inka mali godava  <img src="https://i.pinimg.com/736x/d4/0d/e4/d40de46d52a6b0c2feeb5db93f22368b.jpg" width="50"/>
          </p>
        </article>

        <article className="g3-memory-card">
          <span className="g3-memory-node" aria-hidden="true"></span>
          <p className="g3-memory-text">
              .. eloga feb ochindi insta deactivate cheseskunav
              Apudu na dagara ne number ledu lab ki ele tapudu kanipiste ade peda mahabagyam  <img src="https://i.pinimg.com/736x/74/b7/71/74b771e252feae5b25d1776d1f26f5e0.jpg" width="50"/>
              .. mali active chesav mali godava Enduku late ga active ani
              matladukodam manesam eloga fest ochesindi ah time ke matladukole idaram ninu chudam ani ocha but kanabadeledu ..  mali Edo la matladukunam eloga mali me akka vala 
              frnd gurinchi chepav mali insta deactivate cheseskunav ... Finally nak ne number ichav kanisam  ..eheheh  <img src="https://i.pinimg.com/736x/04/a5/6c/04a56c253a203f124eb0b721fe49db70.jpg" width="50"/>
              ... Phone kuda cheyadam jarigindi  <img src="https://i.pinimg.com/736x/4b/b4/b2/4bb4b23f8300016d5d3ca66288841063.jpg" width="50"/>...
          </p>
        </article>

        <article className="g3-memory-card">
          <span className="g3-memory-node" aria-hidden="true"></span>
          <p className="g3-memory-text">
            Mali godava padam kuda jarigindi  <img src="https://i.pinimg.com/736x/6a/31/db/6a31db73b52443de496f96631b8ee792.jpg" width="50"/> sare sodi apedam .. may 6th kalisam actually Apudu kuda godava adkunam nen Edo nek choclate ichesi elpodam ankuna kani ninu chusaka 😳 
            kopam poindi  <img src="https://i.pinimg.com/736x/b3/c4/c7/b3c4c7a0e1a5babc950e10a89f02f5a5.jpg" width="50"/>.. chala matladukunam photo kuda teskunam first time idaram bayata meet and photo kuda. Aroju entha baga matladukunam .. eletapudu kuda enaki tirgi mali kalustamo 
            ledo ankunam . May 14 th phone chesav bane undi block chesesav .. tarvata mali cheste nuv intlo unapudu chestav ani block .. mala gayab sem lo na bdy mundu mali m
            atladav .. apude kada ne fav beetroot gurinchi chepav  me mummy ondaru elu washroom lo usesa annav .. just harshiniii things  <img src="https://i.pinimg.com/736x/a3/4a/48/a34a4816a8d620a17efb2f53b2385153.jpg" width="50"/>

            ... Sem ayaka full game adukundam annav varanasi poyav  <img src="https://i.pinimg.com/736x/bd/32/68/bd326851445b7fe863c6d0b026d48f61.jpg" width="50"/>
          poni elthe elav ah gap lo godava adeskunam nepal photo petamante border photo petav .. bread omlet meda h ani raste   hm ani petav marchiponu adi matram ...  <img src="https://i.pinimg.com/736x/56/dc/76/56dc76fa78c83aafe26b27916f40765f.jpg" width="50"/>
          </p>
        </article>

        <article className="g3-memory-card">
          <span className="g3-memory-node" aria-hidden="true"></span>
          <p className="g3-memory-text">
           <span className="g3-highlight">Here comes the plot ..</span><img src="https://i.pinimg.com/736x/3c/1b/49/3c1b4959765fe2593c8184fad8bf6f43.jpg"/> 
           inka start jun 30 chala peda godava adi nak gurtucheskoli ani asala ledu
          .. state eh maripendi naku ... <span className="g3-highlight">But oka vidam ga apude nak ardam ayindi nuv ante nak entha istamo.</span><img src="https://i.pinimg.com/736x/05/41/76/05417606334072c85bbc463fad6634cd.jpg"/>
          ..  edaite adi ayindi elagaina Edo chedam ani fix so started .. avani nek telusu but nen k drama ela 
          start chesa ante nuve chudamanav same ade date 2521 insta lo petkunav nen adiga nuv k drama anagane ape
          <img src="https://i.pinimg.com/736x/6d/4a/02/6d4a022b29ce165692672be0d35ec1df.jpg"/>
          mana but nek istam kada Enduku em undi chudam ani ne fav list open chesa 1st crash landing...  Start chesa
            ..  first vichitram esindi tarvata asahyam esindi tarvata na meda nake virakti ochindi tarvata super g
          a undi ... Ante first time kada ... Wow hero country datesing .. eloga nuv komi can't Communicate petav
          stry . mali karigipen <img src="https://i.pinimg.com/736x/a3/4a/48/a34a4816a8d620a17efb2f53b2385153.jpg"/>
           mali one month tarvata july lo msg peta dobe manav <img src="https://i.pinimg.com/736x/6d/4a/02/6d4a022b29ce165692672be0d35ec1df.jpg"/>
            marchiponu  mali batimala dobe manav <img src="https://i.pinimg.com/736x/6d/4a/02/6d4a022b29ce165692672be0d35ec1df.jpg"/>
           mali august 19 frnd ana dabang anav <img src="https://i.pinimg.com/736x/6d/4a/02/6d4a022b29ce165692672be0d35ec1df.jpg"/>
            ... Hit me hard ya hit me ...  Oka range lo matal lev super ...<img src="https://i.pinimg.com/736x/dc/5c/e0/dc5ce070919d8d7946d5702c120f0d3f.jpg"/>
          </p>
        </article>

        <article className="g3-memory-card">
          <span className="g3-memory-node" aria-hidden="true"></span>
          <p className="g3-memory-text">
            Nekosam entha prayer chesan ante nakosam kuda nen epudu cheskole .. papam god ori babu na bura tinaka elu
             matladko ani tosesar Apudu matladav  successfully ....<img src="https://i.pinimg.com/736x/bd/4a/a3/bd4aa3949166287e5a174c625b9d5c15.jpg"/> September sem result kotav 9.6 mava ewwwwww
              college topper...  Mana idari gurinchi matladali ante motham godava godava godava matladukodam manedam 
              ...  Me tamudiki anaya unadani cheple asla adu tamude kadu  aditho matladakapodaniki karnam adu cheple
              ani kadu adu ne gurinchi me cousins daga cheptunad anav ani nak ala istam le anduke....  <img src="https://i.pinimg.com/736x/3f/6c/d6/3f6cd62b4a50c6252f71f5d4a44af7c9.jpg"/>
          </p>
        </article>

        <article className="g3-memory-card">
          <span className="g3-memory-node" aria-hidden="true"></span>
          <p className="g3-memory-text">
        <span className="g3-highlight">Conclusion:</span> nek andam ga untav ani pogaru ego attitude  nak telidu na dagara ala untavo andari dagara alane
        untavo but nak nuv alane istam ela una istam  ..<img src="https://i.pinimg.com/736x/ad/15/92/ad15923bc4551b31d583ce76d6e3c90a.jpg"/>
           more I trust u more than anyone eh new year ki na ayushu
        kuda puskuni 100 years batike <img src="https://i.pinimg.com/736x/ad/f2/b7/adf2b73d89d491823d91321c9d637c7d.jpg"/>
        Edo chachipotha anav ga ne peru meda ma church dagara beggers ki money estuna ninu bless
        cheymani 100 years batikestav le ala ani chachipodaniki trials eyka nene champesta ...🔪 <img src="https://i.pinimg.com/736x/dd/c9/6e/ddc96ef2891e05d57285bc2307ba6e6d.jpg"/>
         Actually nuv ankovachu ivani
        ave panlu kavu ani but maybe nen fail avachu but kanisam na prayers god ayina vintaru na insta chusav ga ani ah reels
            eh kanisam ah vidam ga ayina na wish neraverustar ani<img src="https://i.pinimg.com/736x/57/1f/e0/571fe0dcbd34a2fd6284bdcdbada8745.jpg"/> 
            ala ane kadu <span className="g3-highlight">just I have only one life and I want to spend that with uh</span> <img  src="https://i.pinimg.com/736x/50/32/57/503257560762bddc9c5906cb640b14ea.jpg"/>
            <span className="g3-highlight">that's all .. nuv nakosam em cheyakarle asala em cheyka nen motham chesta nuv ela unavo epatiki alane undu ...</span><img src="https://i.pinimg.com/736x/3b/d6/6b/3bd66bfa2f85ea0c67544058505714c7.jpg"/>
          </p>
        </article>

        <article className="g3-memory-card">
          <span className="g3-memory-node" aria-hidden="true"></span>
          <p className="g3-memory-text">
            Ne frnds tho enjoy chey anduke nen na kosam evartho matladam mane unfollow kotu ala chey ila chey ani ananu epudu
                em avtado telidu but I will always pray for ur good <img src="https://i.pinimg.com/736x/a4/b4/d0/a4b4d0e19b1d1de2abff4540697e8f85.jpg"/>
                 nek dogs istam ga penchukundam ankuntuna ma mummy ni
                opistuna Apudu epudaina nuv complex oste testa adkovachu nuvu .... <img src="https://i.pinimg.com/736x/3d/64/ce/3d64ce43304f840864b6cd11477d3c66.jpg"/>
          </p>
        </article>

        <article className="g3-memory-card g3-memory-card-note">
          <span className="g3-memory-node" aria-hidden="true"></span>
          <h4 className="g3-memory-note"><span className="g3-highlight">eh peda manshini nen telenu nekosam so  photo tho saripetesko happy New Year...enjoy pandagoww ne dialouge eh ..</span></h4>
          <img className="he" src="https://i.pinimg.com/736x/c3/b8/c3/c3b8c3d39a0380793faf9b3e3def97cf.jpg"/>
        </article>
      </div>
    </div>
)
};

export default Page3;
