import Image from "next/image";


export default function Quemsao(){
    return(

 <div className="container">

      <div className="titulo-box">
        <h1>Comissão de Formatura</h1>
      </div>

      <div className="grid-membros">

        <div className="membro">
          <Image 
           src="/porto.jpeg"
            alt="porto "
            width={150}
            height={150}
            className="foto"
          />
          <h3>Porto</h3>
          <p>Presidente</p>
        </div>

        <div className="membro">
          <Image 
            src="/fernanda.jpeg"
            alt="Maria - Tesoureira"
            width={150}
            height={150}
            className="foto"
          />
          <h3>Fernanda</h3>
          <p>Vice-Presidente</p>
        </div>

        <div className="membro">
          <Image 
            src="/hugo.jpeg"
            alt="hugo"
            width={150}
            height={150}
            className="foto"
          />
          <h3>Hugo</h3>
          <p>1º Tesoureiro</p>
        </div>

<div className="membro">
          <Image 
            src="/alann.jpeg"
            alt="alanna"
            width={150}
            height={150}
            className="foto"
          />
          <h3>Alanna</h3>
          <p>2º Tesoureira</p>
        </div>

        <div className="membro">
          <Image 
            src="/pamela.jpeg"
            alt="winter"
            width={150}
            height={150}
            className="foto"
          />
          <h3>Winter</h3>
          <p>1º Secretaria</p>
        </div>

        <div className="membro">
          <Image 
            src="/giovana.jpeg"
            alt="natiely"
            width={150}
            height={150}
            className="foto"
          />
          <h3>Natielly</h3>
          <p>2º Secretaria</p>
        </div>

        <div className="membro">
          <Image 
            src="/biazotto.jpeg"
            alt="biazotto"
            width={150}
            height={150}
            className="foto"
          />
          <h3>Biazotto</h3>
          <p>Marketing</p>
        </div>

        <div className="membro">
          <Image 
            src="/ana.jpeg"
            alt="ana"
            width={150}
            height={150}
            className="foto"
          />
          <h3>Ana Beatriz</h3>
          <p>Marketing</p>
        </div>

        <div className="membro">
          <Image 
            src="/michelotto.jpeg"
            alt="michelotto"
            width={150}
            height={150}
            className="foto"
          />
          <h3>Michelotto</h3>
          <p>Equipe de negociação</p>
        </div>

        <div className="membro">
          <Image 
            src="/rosario.jpeg"
            alt="rosario"
            width={150}
            height={150}
            className="foto"
          />
          <h3>Rosario</h3>
          <p>Equipe de negociação</p>

          <div className="membro">
          <Image 
            src="/nsei.jpeg"
            alt="nsei"
            width={150}
            height={150}
            className="foto"
          />
          <h3>Maciel</h3>
          <p>Equipe de negociação</p>
        </div>

        </div>
      </div>

    </div>
  );
}