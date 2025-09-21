import React from "react";
import { motion } from "framer-motion";
import "./App.css";

const NUM_FLOWERS = 60; // cantidad de flores cayendo

function App() {
  return (
    <div className="container">
      <h1 className="title">Amor, estas flores son para ti 💛🌻💕</h1>

      {Array.from({ length: NUM_FLOWERS }).map((_, i) => (
        <motion.div
          key={i}
          className="flower"
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: "110vh", opacity: 1 }}
          transition={{
            duration: Math.random() * 4 + 4, // tiempo aleatorio de caída
            repeat: Infinity,
            delay: Math.random() * 5, // cada flor empieza en distinto momento
            ease: "linear"
          }}
          style={{
            left: `${Math.random() * 100}vw`, // posición aleatoria horizontal
            fontSize: `${Math.random() * 20 + 25}px` // tamaño variado
          }}
        >
          🌻
        </motion.div>
      ))}
    </div>
  );
}

export default App;
