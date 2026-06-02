import React, { useState, useEffect, useRef } from "react";
import Confetti from "react-confetti";
import music from "./assets/music.mp3";

export default function App() {
  const [heartPosition, setHeartPosition] = useState({
  top: "50%",
  left: "50%",
});

const [movesLeft, setMovesLeft] = useState(3);
  const [revealed, setRevealed] = useState([false, false, false, false]);
  const [page, setPage] = useState("home");
  const [score, setScore] = useState(0);
  const [found, setFound] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const audioRef = useRef(null);

  const startMusic = () => {
    audioRef.current?.play();
  };

  useEffect(() => {
    if (score >= 15) setPage("quiz");
  }, [score]);

  const hiddenIndex = 4;
  const moveHeart = () => {
  if (movesLeft > 0) {
    const randomTop = Math.random() * 70 + 10;
    const randomLeft = Math.random() * 70 + 10;

    setHeartPosition({
      top: `${randomTop}%`,
      left: `${randomLeft}%`,
    });

    setMovesLeft((prev) => prev - 1);
  } else {
    setScore(score + 15);
  }
};

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-purple-100 to-rose-200 flex items-center justify-center p-4">
      <audio
        ref={audioRef}
        loop
        src={music}
      />

      {showConfetti && <Confetti />}

      {page === "home" && (
        <div className="max-w-xl text-center bg-white/40 p-8 rounded-3xl shadow-xl">
          <img
            src="https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExdWowcWtwb3RmbTduYjYxbW9uZmJlNWpiZmgwcnBqdzUyd3lndDVpbSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/yjvfyJN1regrQLDxGl/giphy.gif"
            className="mx-auto w-64 rounded-xl"
          />
          <h1 className="text-4xl font-bold mt-5">Hey You ❤️</h1>
          <p className="mt-4 text-xl">
            Someone misses you... okay maybe a LOT 🥺
          </p>

          <button
            onClick={() => {
              startMusic();
              setPage("reasons");
            }}
            className="mt-6 px-6 py-3 bg-pink-500 text-white rounded-xl"
          >
            Continue 💌
          </button>
        </div>
      )}

     {page === "reasons" && (
  <div className="max-w-xl bg-white/40 p-8 rounded-3xl shadow-xl">
    <h1 className="text-3xl font-bold text-center mb-5">
      Why I Miss You ❤️
    </h1>

    <p className="text-center mb-6 text-gray-700">
      Click the purple hearts to reveal my secret reasons 💜✨
    </p>

    <div className="grid grid-cols-2 gap-4">
      {[
        "I miss your talks 😂",
        "I miss our laughs ❤️",
        "I miss annoying you 😈",
        "I miss our walks ✨",
      ].map((reason, index) => (
        <div
          key={index}
          onClick={() => {
            const updated = [...revealed];
            updated[index] = true;
            setRevealed(updated);
          }}
          className="cursor-pointer bg-pink-500 text-white p-4 rounded-2xl shadow-lg text-center hover:scale-105 transition"
        >
          {revealed[index] ? (
            <span>{reason}</span>
          ) : (
            <span className="text-4xl">💜</span>
          )}
        </div>
      ))}
    </div>

    {revealed.every((item) => item) && (
      <div className="mt-6 bg-pink-100 p-4 rounded-xl text-center">
        <p className="font-semibold text-pink-700">
          and I miss Everything 🥺💖
        </p>
      </div>
    )}

    <button
      onClick={() => setPage("heartgame")}
      className="mt-6 w-full py-3 bg-purple-500 text-white rounded-xl"
    >
      Game! 🎮
    </button>
  </div>
)}

      {page === "heartgame" && (
  <div className="relative h-screen w-full overflow-hidden">
    <h1 className="text-4xl font-bold text-center mt-10">
      For You! Catch My Heart ❤️
    </h1>

    <p className="text-center mt-4 text-lg">
      Catch it if you can 😏💖
    </p>

    <button
      onClick={moveHeart}
      style={{
        position: "absolute",
        top: heartPosition.top,
        left: heartPosition.left,
        transform: "translate(-50%, -50%)",
      }}
      className="text-8xl animate-bounce transition-all duration-500"
    >
      ❤️
    </button>

    {movesLeft === 0 && (
      <p className="absolute bottom-10 left-1/2 -translate-x-1/2 text-pink-600 font-semibold">
        Come on...Click and you'll catch my heart 🥺❤️
      </p>
    )}
  </div>
)}

      {page === "quiz" && (
        <div className="max-w-xl text-center bg-white/40 p-8 rounded-3xl">
          <h1 className="text-3xl font-bold mb-5">Here with Quiz 💭</h1>

          <div className="space-y-4">
            <div className="bg-white p-4 rounded-xl">
              Who is more annoying? ❤️
              <p>Answer: hehe...YOU</p>
            </div>
            <div className="bg-white p-4 rounded-xl"> 
               Who is funny? ❤️
              <p>Answer: You ...LOL 😌</p>
            </div>
            <div className="bg-white p-4 rounded-xl">
              Who is awesome?✨
              <p> You?...Nahh...ok ok You!</p>
            </div>
          </div>

          <button
            onClick={() => setPage("findheart")}
            className="mt-6 px-6 py-3 bg-pink-500 text-white rounded-xl"
          >
            Next 🎮
          </button>
        </div>
      )}

      {page === "findheart" && (
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-5">Find My Heart ❤️</h1>
          

          <div className="grid grid-cols-3 gap-3">
            {[...Array(9)].map((_, i) => (
              <button
                key={i}
                onClick={() => i === hiddenIndex && setFound(true)}
                className="w-24 h-24 bg-white rounded-xl shadow text-5xl"
              >
                {found && i === hiddenIndex ? "❤️" : "❓"}
              </button>
              
            ))}
            
          </div>
          

          {found && (
            <div>
              <p className="mt-5 text-2xl">
                You found the place where I keep you ❤️
              </p>

              <button
                onClick={() => setPage("messages")}
                className="mt-4 px-6 py-3 bg-purple-500 text-white rounded-xl"
              >
                Continue 💌
              </button>
            </div>
          )}
        </div>
      )}

      {page === "messages" && (
        <div className="max-w-xl bg-white/40 p-8 rounded-3xl">
          <h1 className="text-3xl font-bold text-center mb-5">
            Secret Messages 💌
          </h1>

          <div className="space-y-3">
            <div className="bg-white p-3 rounded-xl">
              Thank you for existing ❤️
            </div>
            <div className="bg-white p-3 rounded-xl">
              You make ordinary days special ✨
            </div>
            <div className="bg-white p-3 rounded-xl">
              Some people never leave your mind 💕
            </div>
          </div>

          <button
            onClick={() => {
              setShowConfetti(true);
              setPage("final");
            }}
            className="mt-6 w-full py-3 bg-pink-500 text-white rounded-xl"
          >
            Final 🎁
          </button>
        </div>
      )}

      {page === "final" && (
        <div className="max-w-xl text-center bg-white/40 p-8 rounded-3xl">
          <img
            src="https://media4.giphy.com/media/v1.Y2lkPTc5MGI3NjExNnZnbm9hb2Q4cTBpODJmZTBuZnBnZTRwdjVtMmY1YzhrbHZtZHllMyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/t8xgPfC5oNIRMrNooe/giphy.gif"
            className="mx-auto w-64 rounded-xl"
          />

          <h1 className="text-5xl font-bold mt-5 text-pink-600">
            I Miss You ❤️
          </h1>

          <p className="mt-4 text-xl">
            I miss you more than I expected to 😊💖. Some days are busy, some days are normal, but there are always little moments that remind me of you. Whether it's a random thought🌷, a song, or something funny that happens🌍, I often find myself wishing I could share it with you🌸✨.

No matter how much time passes or how far apart we are, you still hold a special place in my heart. I genuinely miss our conversations🥹❤️🌹, your presence, and the way you make ordinary moments feel a little more special.💕

Just wanted you to know that you've been on my mind, and yes... I miss you... My favourite human recently. 💖


          </p>

          <button
            onClick={() => window.location.reload()}
            className="mt-6 px-6 py-3 bg-purple-600 text-white rounded-xl"
          >
            Replay 🔄
          </button>
        </div>
      )}
    </div>
  );
}
