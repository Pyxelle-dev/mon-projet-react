import { useState } from "react";
import Titre from "./components/Titre.jsx"; // ← import

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <main style={{ fontFamily: "system-ui", padding: "2rem" }}>
      <Titre>Bonjour Sabrina — Mon premier React 🚀</Titre> {/* ← utilisation */}
      <p>Ceci est rendu par le composant <code>App</code>.</p>

      <section style={{ marginTop: "1.5rem" }}>
        <h2>Mini compteur</h2>
        <p>Valeur : <strong>{count}</strong></p>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button onClick={() => setCount(count + 1)}>+1</button>
          <button onClick={() => setCount(count - 1)}>-1</button>
          <button onClick={() => setCount(0)}>Reset</button>
        </div>
      </section>
    </main>
  );
}
