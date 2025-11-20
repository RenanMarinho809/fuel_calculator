import "./App.css";
import logoImg from "./assets/logo.png";

import { useState, type FormEvent } from "react";

interface InfoProps {
  title: string;
  gasolina: string | number;
  alcool: string | number;
}

function App() {
  const [gasolinaInput, setGasolinaInput] = useState(0);
  const [alcoolInput, setAlcoolInput] = useState(0);
  const [info, setInfo] = useState<InfoProps>();

  function calcular(event: FormEvent<HTMLFormElement>) {
    let calculo = gasolinaInput / alcoolInput;

    if (calculo <= 0.7) {
      setInfo({
        title: "Compensa usar Álcool",
        gasolina: formatarMoeda(gasolinaInput),
        alcool: alcoolInput,
      });
    } else {
      setInfo({
        title: "Compensa usar Gasolina",
        gasolina: formatarMoeda(gasolinaInput),
        alcool: alcoolInput,
      });
    }

    event.preventDefault();
  }

  function formatarMoeda(value: number) {
    let valorFormatado = value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });

    return valorFormatado;
  }

  return (
    <div>
      <main className="container" onSubmit={calcular}>
        <img className="logo" src={logoImg} alt="logo" />
        <h1 className="title">Qual a melhor opção?</h1>

        <form className="form">
          <label>Àlcool (preço por litro):</label>
          <input
            className="input"
            type="number"
            placeholder="4,90"
            step="0.01"
            min={"1"}
            required
            value={alcoolInput}
            onChange={(e) => setAlcoolInput(Number(e.target.value))}
          />

          <label>Gasolina (preço por litro):</label>
          <input
            className="input"
            type="number"
            placeholder="4,90"
            step="0.01"
            min={"1"}
            required
            value={gasolinaInput}
            onChange={(e) => setGasolinaInput(Number(e.target.value))}
          />

          <input className="button" type="submit" value="Calcular" />
        </form>

        {info && Object.keys(info).length > 0 && (
          <section className="result">
            <h1 className="result-title">{info.title}</h1>

            <span>Álcool {info.alcool}</span>
            <span>Gasolina {info.gasolina}</span>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
