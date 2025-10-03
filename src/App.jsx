import { useState } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <main style={{ fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif", padding: "2rem", lineHeight: 1.5 }}>
      <h1>Bonjour Sabrina — Mon premier React 🚀</h1>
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
