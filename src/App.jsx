import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

export default function App() {
  const [message, setMessage] = useState(
`Happy Valentine's Day my Love. thank you for everthing you've done for me. the memories we've created, i will hold them dear within my heart, along with those unforgettable moments. from our forst laugh together to the enjoy you bring me every day, you remain my constant support even my darkest moments. You are the beginning and the end of my thoughts. You are the reason why i smile every day, why i feel alive and hopeful, why i cherish every moment we share. You are my best friend, my partner, my soulmate. You have given me so much love and happiness, and i can never thank you enough for that. You are the most beautiful person i have ever known, inside and out. You make me want to be a better person, to grow with you, support you, to cherish you. You are My Valentine, today and always
I love you the with all my heartHappy Valentine's Day my Love. thank you for everthing you've done for me. the memories we've created, i will hold them dear within my heart, along with those unforgettable moments. from our forst laugh together to the enjoy you bring me every day, you remain my constant support even my darkest moments. I Love You always

You are the beginning and the end of my thoughts. You are the reason why i smile every day, why i feel alive and hopeful, why i cherish every moment we share.

You are my best friend, my partner, my soulmate. You have given me so much love and happiness, and i can never thank you enough for that.

You are the most beautiful person i have ever known, inside and out. You make me want to be a better person, to grow with you, support you, to cherish you.

You are My Valentine, today and always
I love you the with all my heart🤍`
  );

  const [poem, setPoem] = useState("");
  const [images, setImages] = useState([]);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef(null);

  const poems = [
    "my heart belongs to you, today, tomorrow, always.",
    "my love for you fills my heart to the brim, and could go on to fill a hundred.",
    "across all maps and through all time, your hand in mine feels so divine."
  ];

  const generatePoem = () => {
    setPoem(poems[Math.floor(Math.random() * poems.length)]);
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (musicOn) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setMusicOn(!musicOn);
  };

  const handleImages = (e) => {
    const files = Array.from(e.target.files);
    const urls = files.map(file => URL.createObjectURL(file));
    setImages(urls);
  };

  return (
    <div style={styles.page}>
      <audio ref={audioRef} src="/ivy.mp3" loop />

      <div style={styles.overlay} />

      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: -50, x: Math.random() * window.innerWidth }}
          animate={{ y: "110vh" }}
          transition={{
            duration: 6 + Math.random() * 6,
            repeat: Infinity,
            ease: "linear"
          }}
          style={styles.heart}
        >
          ❤️
        </motion.div>
      ))}

      <div style={styles.content}>
        <h1 style={styles.title}>Valentine’s Digital Love Letter 💖</h1>

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          style={styles.textarea}
        />

        <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
          <button onClick={generatePoem} style={styles.button}>
            ✨ Generate Secret Poem
          </button>

          <button onClick={toggleMusic} style={styles.button}>
            {musicOn ? "⏸ Pause Music" : "🎵 Play Music"}
          </button>
        </div>

        {poem && <p style={styles.poem}>{poem}</p>}

        <h2 style={styles.subtitle}>Our Memories 📸</h2>

        <input type="file" multiple onChange={handleImages} />

        {images.length > 0 && (
          <div style={styles.gallery}>
            {images.map((img, i) => (
              <img key={i} src={img} alt="memory" style={styles.image} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    width: "100vw",
    minHeight: "100vh",
    backgroundImage: "url('/background.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    position: "relative",
    overflow: "hidden",
    padding: "40px",
    boxSizing: "border-box",
    fontFamily: "Georgia, serif",
  },

  overlay: {
    position: "absolute",
    inset: 0,
    background: "rgba(0,0,0,0.6)",
    zIndex: 0,
  },

  content: {
    maxWidth: "1100px",
    margin: "0 auto",
    textAlign: "center",
    position: "relative",
    zIndex: 1,
    color: "white",
    paddingBottom: "120px",
  },

  title: {
    fontSize: "3rem",
    marginBottom: "20px",
    color: "#ff8acb",
  },

  textarea: {
    width: "100%",
    height: "220px",
    resize: "none",
    borderRadius: "18px",
    padding: "18px",
    fontSize: "16px",
    border: "none",
    marginBottom: "40px",
  },

  button: {
    background: "linear-gradient(135deg,#ff6fb1,#ff9ad5)",
    border: "none",
    padding: "14px 28px",
    borderRadius: "999px",
    color: "white",
    fontSize: "16px",
    cursor: "pointer",
  },

  poem: {
    fontStyle: "italic",
    marginTop: "30px",
    whiteSpace: "pre-line",
  },

  subtitle: {
    marginTop: "40px",
    marginBottom: "12px",
  },

  gallery: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: "16px",
    marginTop: "30px",
  },

  image: {
    width: "100%",
    height: "240px",
    objectFit: "cover",
    borderRadius: "18px",
  },

  heart: {
    position: "absolute",
    top: 0,
    fontSize: "22px",
    opacity: 0.8,
    zIndex: 0,
  },
};
