import { useState } from "react";
import "./App.css";
import CryptoJS from "crypto-js";

function App() {
  const [texto, setTexto] = useState("");
  const [llave, setLlave] = useState("");
  const [resultado, setResultado] = useState("");
  const [error, setError] = useState("");

  const cifrar = () => {
    setError("");

    if (!texto.trim() || !llave.trim()) {
      setError("Ingresa el texto y la llave para cifrar.");
      return;
    }

    const textoCifrado = CryptoJS.AES.encrypt(texto, llave).toString();
    setResultado(textoCifrado);
  };

  const descifrar = () => {
    setError("");

    if (!texto.trim() || !llave.trim()) {
      setError("Ingresa el texto cifrado y la llave para descifrar.");
      return;
    }

    const pareceCifradoCryptoJs = texto.trim().startsWith("U2FsdGVkX1");
    const bytes = CryptoJS.AES.decrypt(texto, llave);
    const textoDescifrado = bytes.toString(CryptoJS.enc.Utf8);

    if (!textoDescifrado) {
      if (!pareceCifradoCryptoJs) {
        setError(
          "Ese texto no parece estar cifrado. Primero usa 'Cifrar' o pega un texto cifrado valido.",
        );
      } else {
        setError("No se pudo descifrar. Revisa que la llave sea correcta.");
      }
      setResultado("");
      return;
    }

    setResultado(textoDescifrado);
  };

  return (
    <main className="cipher-app">
      <section className="cipher-card">
        <h1>Cifrador AES</h1>
        <p className="subtitle">
          Escribe tu texto y tu llave para cifrar o descifrar.
        </p>

        <label htmlFor="texto">Texto</label>
        <textarea
          id="texto"
          value={texto}
          onChange={(event) => setTexto(event.target.value)}
          placeholder="Escribe texto normal o texto cifrado"
          rows={5}
        />

        <label htmlFor="llave">Llave</label>
        <input
          id="llave"
          type="text"
          value={llave}
          onChange={(event) => setLlave(event.target.value)}
          placeholder="Ingresa la llave"
        />

        <div className="actions">
          <button type="button" onClick={cifrar}>
            Cifrar
          </button>
          <button type="button" className="secondary" onClick={descifrar}>
            Descifrar
          </button>
        </div>

        {error && <p className="error">{error}</p>}

        <label htmlFor="resultado">Resultado</label>
        <textarea
          id="resultado"
          value={resultado}
          readOnly
          placeholder="Aqui se mostrara el resultado"
          rows={5}
        />
      </section>
    </main>
  );
}

export default App;
