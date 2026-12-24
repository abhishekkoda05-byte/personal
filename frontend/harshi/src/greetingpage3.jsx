import "./g3.css";
import song from "./files/song3.mp3";
import { useRef, useEffect } from "react";

function Page3(){
   const Ref = useRef(null);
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
        </div>
      </div>
     
       <p>
        Hii Harshini <img src="https://i.pinimg.com/736x/3a/f1/01/3af101913f8a552032e1171410a7f658.jpg" width="50"/>..... First Happy New Year
         <img src="https://i.pinimg.com/736x/96/83/07/9683070a408adadc1127587a40dd9d47.jpg" />
        .  Where should I start ahhhh ok let's go back to 2026 telugu comfortable ok .. <img src="https://i.pinimg.com/736x/57/ff/7c/57ff7c1f7927a8c34b3728557f1c8831.jpg" width="50"/>
         . Oka year lo 365 days Andulo 330 days netho godava padanike ayipoyay <img src="https://i.pinimg.com/736x/74/78/ba/7478bad98456c6458c780c14a3b6c940.jpg" width="50"/>
          .. sagam rojlu matladukokanda jan lo bane matladav 
         nak ba gurtu Apudu late night chats ratri gn petakunda padkomu marchipothe inka mali godava  <img src="https://i.pinimg.com/736x/d4/0d/e4/d40de46d52a6b0c2feeb5db93f22368b.jpg" width="50"/>
         .. eloga feb ochindi insta deactivate cheseskunav
          Apudu na dagara ne number ledu lab ki ele tapudu kanipiste ade peda mahabagyam  <img src="https://i.pinimg.com/736x/74/b7/71/74b771e252feae5b25d1776d1f26f5e0.jpg" width="50"/>
          .. mali active chesav mali godava Enduku late ga active ani
          matladukodam manesam eloga fest ochesindi ah time ke matladukole idaram ninu chudam ani ocha but kanabadeledu ..  mali Edo la matladukunam eloga mali me akka vala 
          frnd gurinchi chepav mali insta deactivate cheseskunav ... Finally nak ne number ichav kanisam  ..eheheh  <img src="https://i.pinimg.com/736x/04/a5/6c/04a56c253a203f124eb0b721fe49db70.jpg" width="50"/>
          ... Phone kuda cheyadam jarigindi  <img src="https://i.pinimg.com/736x/4b/b4/b2/4bb4b23f8300016d5d3ca66288841063.jpg" width="50"/>...
           Mali godava padam kuda jarigindi  <img src="https://i.pinimg.com/736x/6a/31/db/6a31db73b52443de496f96631b8ee792.jpg" width="50"/> sare sodi apedam .. may 6th kalisam actually Apudu kuda godava adkunam nen Edo nek choclate ichesi elpodam ankuna kani ninu chusaka 😳 
           kopam poindi  <img src="https://i.pinimg.com/736x/b3/c4/c7/b3c4c7a0e1a5babc950e10a89f02f5a5.jpg" width="50"/>.. chala matladukunam photo kuda teskunam first time idaram bayata meet and photo kuda. Aroju entha baga matladukunam .. eletapudu kuda enaki tirgi mali kalustamo 
           ledo ankunam . May 14 th phone chesav bane undi block chesesav .. tarvata mali cheste nuv intlo unapudu chestav ani block .. mala gayab sem lo na bdy mundu mali m
           atladav .. apude kada ne fav beetroot gurinchi chepav  me mummy ondaru elu washroom lo usesa annav .. just harshiniii things  <img src="https://i.pinimg.com/736x/a3/4a/48/a34a4816a8d620a17efb2f53b2385153.jpg" width="50"/>

           ... Sem ayaka full game adukundam annav varanasi poyav  <img src="https://i.pinimg.com/736x/bd/32/68/bd326851445b7fe863c6d0b026d48f61.jpg" width="50"/>
         poni elthe elav ah gap lo godava adeskunam nepal photo petamante border photo petav .. bread omlet meda h ani raste   hm ani petav marchiponu adi matram ...  <img src="https://i.pinimg.com/736x/56/dc/76/56dc76fa78c83aafe26b27916f40765f.jpg" width="50"/>
       
          Here comes the plot ..<img src="https://i.pinimg.com/736x/3c/1b/49/3c1b4959765fe2593c8184fad8bf6f43.jpg"/> 
          inka start jun 30 chala peda godava adi nak gurtucheskoli ani asala ledu
         .. state eh maripendi naku ... But oka vidam ga apude nak ardam ayindi nuv ante nak entha istamo.<img src="https://i.pinimg.com/736x/05/41/76/05417606334072c85bbc463fad6634cd.jpg"/>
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
            Nekosam entha prayer chesan ante nakosam kuda nen epudu cheskole .. papam god ori babu na bura tinaka elu
             matladko ani tosesar Apudu matladav  successfully ....<img src="https://i.pinimg.com/736x/bd/4a/a3/bd4aa3949166287e5a174c625b9d5c15.jpg"/> September sem result kotav 9.6 mava ewwwwww
              college topper...  Mana idari gurinchi matladali ante motham godava godava godava matladukodam manedam 
              ...  Me tamudiki anaya unadani cheple asla adu tamude kadu  aditho matladakapodaniki karnam adu cheple
              ani kadu adu ne gurinchi me cousins daga cheptunad anav ani nak ala istam le anduke....  <img src="https://i.pinimg.com/736x/3f/6c/d6/3f6cd62b4a50c6252f71f5d4a44af7c9.jpg"/>
        Conclusion: nek andam ga untav ani pogaru ego attitude  nak telidu na dagara ala untavo andari dagara alane
        untavo but nak nuv alane istam ela una istam  ..<img src="https://i.pinimg.com/736x/ad/15/92/ad15923bc4551b31d583ce76d6e3c90a.jpg"/>
           more I trust u more than anyone eh new year ki na ayushu
        kuda puskuni 100 years batike <img src="https://i.pinimg.com/736x/ad/f2/b7/adf2b73d89d491823d91321c9d637c7d.jpg"/>
        Edo chachipotha anav ga ne peru meda ma church dagara beggers ki money estuna ninu bless
        cheymani 100 years batikestav le ala ani chachipodaniki trials eyka nene champesta ...🔪 <img src="https://i.pinimg.com/736x/dd/c9/6e/ddc96ef2891e05d57285bc2307ba6e6d.jpg"/>
         Actually nuv ankovachu ivani
        ave panlu kavu ani but maybe nen fail avachu but kanisam na prayers god ayina vintaru na insta chusav ga ani ah reels
            eh kanisam ah vidam ga ayina na wish neraverustar ani<img src="https://i.pinimg.com/736x/57/1f/e0/571fe0dcbd34a2fd6284bdcdbada8745.jpg"/> 
            ala ane kadu just I have only one life and I want to spend that with uh <img  src="https://i.pinimg.com/736x/50/32/57/503257560762bddc9c5906cb640b14ea.jpg"/>
            that's all .. nuv nakosam em cheyakarle asala em cheyka nen motham chesta nuv ela unavo epatiki alane undu ...<img src="https://i.pinimg.com/736x/3b/d6/6b/3bd66bfa2f85ea0c67544058505714c7.jpg"/>

            Ne frnds tho enjoy chey anduke nen na kosam evartho matladam mane unfollow kotu ala chey ila chey ani ananu epudu
                em avtado telidu but I will always pray for ur good <img src="https://i.pinimg.com/736x/a4/b4/d0/a4b4d0e19b1d1de2abff4540697e8f85.jpg"/>
                 nek dogs istam ga penchukundam ankuntuna ma mummy ni
                opistuna Apudu epudaina nuv complex oste testa adkovachu nuvu .... <img src="https://i.pinimg.com/736x/3d/64/ce/3d64ce43304f840864b6cd11477d3c66.jpg"/>
       </p>
       <h4>eh peda manshini nen telenu nekosam so  photo tho saripetesko happy New Year...enjoy pandagoww ne dialouge eh ..</h4>
       <img className="he" src="https://i.pinimg.com/736x/c3/b8/c3/c3b8c3d39a0380793faf9b3e3def97cf.jpg"/>
    </div>
)
};

export default Page3;