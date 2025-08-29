import React from "react";
import style from "./home.module.css";
import Navbar from "../components/navbar/Navbar";

function Home() {
  return (
    <div>
      <div>
        <Navbar />
      </div>
      <div className={style.baner}>
        <div>
      <img src="/backof1.png" alt="Backoffice" />
        </div>
        <div>
          <p>
            “Presta atenção, recruta! Ninguém convidou os senhores pra estarem
            aqui. Aqui dentro não existe pai, não existe mãe, não existe amigo.
            Aqui dentro só existe o BACKOFFICE. As suas vidas já não pertencem
            mais a vocês. As suas almas são nossas. Ou vocês aguentam até o fim…
            ou pedem pra sair! E quem ficar, vai sair daqui forjado no fogo,
            pronto pra guerra. Mas não se enganem: a partir de hoje, vocês nunca
            mais serão os mesmos.” -CAPITÃO NASCIMENTO
          </p>
        </div>
      </div>

      <div className={style.dash}>
        <div className={style.dashboard}>
          <h1>5,00</h1>
        </div>

        <div className={style.dashboard2}>
          <h3>Produtividade</h3>
          <div className={style.lines}>
            <div className={style.line}></div>
            <div className={style.line3}></div>
            <div className={style.line2}></div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
