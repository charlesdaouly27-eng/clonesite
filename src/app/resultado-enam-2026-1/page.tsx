import type { Metadata } from "next";
import { Fraunces, Hanken_Grotesk } from "next/font/google";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fraunces",
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hanken",
});

export const metadata: Metadata = {
  title: "Resultado ENAM 2026.1: Lista dos Aprovados na Objetiva | IRD",
  description:
    "A ENFAM divulgou nesta terça-feira o resultado preliminar do 5º Exame Nacional da Magistratura. Veja como consultar sua habilitação, o prazo de recurso e o que muda a partir de agora.",
};

const pageStyles = `
  .enam-page{
    --navy:#040053;
    --navy-2:#131F8C;
    --gold:#EFCE32;
    --gold-soft:#FFF6D6;
    --enam-green:#003118;
    --cream:#F4F6FB;
    --paper:#FFFFFF;
    --ink:#12142B;
    --slate:#545872;
    --rule:#DCE1F0;
    --danger:#8C3B2E;
    --danger-bg:#FBEFEA;
  }
  .enam-page *{box-sizing:border-box;}
  .enam-page{
    background:var(--cream);
    color:var(--ink);
    font-family:var(--font-hanken), sans-serif;
    line-height:1.6;
    -webkit-font-smoothing:antialiased;
  }
  @media (prefers-reduced-motion: reduce){
    .enam-page *{animation-duration:0.001ms !important; transition-duration:0.001ms !important;}
  }

  .enam-page .masthead{
    background:var(--navy);
    color:var(--cream);
    padding:14px 24px;
  }
  .enam-page .masthead-inner{
    max-width:760px;
    margin:0 auto;
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:16px;
  }
  .enam-page .brand{
    display:flex;
    align-items:center;
    gap:10px;
    font-family:var(--font-fraunces), serif;
    font-weight:600;
    font-size:1.05rem;
    letter-spacing:0.02em;
  }
  .enam-page .brand img{height:34px;width:auto;display:block;}
  .enam-page .kicker-top{
    font-size:0.72rem;
    text-transform:uppercase;
    letter-spacing:0.14em;
    color:var(--gold-soft);
    opacity:0.9;
  }
  .enam-page .enam-badge{
    display:inline-flex;
    align-items:center;
    gap:10px;
    background:var(--navy);
    border:1px solid var(--navy-2);
    padding:6px 14px 6px 6px;
    border-radius:30px;
    margin-bottom:18px;
  }
  .enam-page .enam-badge img{height:30px;width:auto;display:block;border-radius:50%;}
  .enam-page .enam-badge span{
    font-size:0.75rem;
    text-transform:uppercase;
    letter-spacing:0.1em;
    color:var(--gold);
    font-weight:700;
  }

  .enam-page main{max-width:760px;margin:0 auto;padding:0 24px;}

  .enam-page .article-head{padding:44px 0 28px;border-bottom:1px solid var(--rule);}
  .enam-page .kicker{
    display:inline-block;
    font-size:0.75rem;
    text-transform:uppercase;
    letter-spacing:0.12em;
    color:var(--navy);
    background:var(--gold-soft);
    padding:5px 12px;
    border-radius:2px;
    font-weight:600;
    margin-bottom:18px;
  }
  .enam-page h1{
    font-family:var(--font-fraunces), serif;
    font-weight:600;
    font-size:2.15rem;
    line-height:1.18;
    margin:0 0 16px;
    color:var(--navy);
    letter-spacing:-0.01em;
  }
  .enam-page .dek{
    font-size:1.1rem;
    color:var(--slate);
    margin:0 0 20px;
    max-width:60ch;
  }
  .enam-page .byline{
    font-size:0.85rem;
    color:var(--slate);
    display:flex;
    gap:10px;
    align-items:center;
  }
  .enam-page .byline .dot{width:3px;height:3px;background:var(--slate);border-radius:50%;}

  .enam-page .lede{
    font-family:var(--font-fraunces), serif;
    font-size:1.2rem;
    line-height:1.55;
    color:var(--navy);
    margin:32px 0 8px;
    font-weight:400;
  }

  .enam-page article p{margin:0 0 20px; font-size:1.02rem;}
  .enam-page article h2{
    font-family:var(--font-fraunces), serif;
    font-weight:600;
    font-size:1.45rem;
    color:var(--navy);
    margin:42px 0 16px;
    padding-top:6px;
    border-top:1px solid var(--rule);
  }

  .enam-page .alert{
    display:flex;
    gap:14px;
    background:var(--danger-bg);
    border-left:3px solid var(--danger);
    padding:18px 20px;
    margin:8px 0 28px;
  }
  .enam-page .alert .flag{
    font-family:var(--font-fraunces), serif;
    font-weight:600;
    color:var(--danger);
    font-size:0.95rem;
    white-space:nowrap;
  }
  .enam-page .alert p{margin:0;font-size:0.96rem;color:#3d2620;}

  .enam-page .steps{list-style:none;margin:0 0 28px;padding:0;counter-reset:step;}
  .enam-page .steps li{
    counter-increment:step;
    display:flex;
    gap:16px;
    padding:14px 0;
    border-bottom:1px solid var(--rule);
    font-size:0.98rem;
  }
  .enam-page .steps li:before{
    content:counter(step);
    font-family:var(--font-fraunces), serif;
    font-weight:600;
    color:var(--gold);
    border:1px solid var(--gold);
    width:28px;height:28px;
    min-width:28px;
    border-radius:50%;
    display:flex;align-items:center;justify-content:center;
    font-size:0.85rem;
  }
  .enam-page .steps a{color:var(--navy);font-weight:600;}

  .enam-page .timeline{
    margin:8px 0 32px;
    border-left:2px solid var(--gold);
    padding-left:0;
  }
  .enam-page .tl-item{
    position:relative;
    padding:0 0 24px 26px;
  }
  .enam-page .tl-item:last-child{padding-bottom:0;}
  .enam-page .tl-item:before{
    content:'';
    position:absolute;
    left:-7px; top:3px;
    width:12px;height:12px;
    border-radius:50%;
    background:var(--cream);
    border:2px solid var(--gold);
  }
  .enam-page .tl-item.now:before{background:var(--gold);}
  .enam-page .tl-date{
    font-family:var(--font-fraunces), serif;
    font-weight:600;
    color:var(--navy);
    font-size:1rem;
  }
  .enam-page .tl-label{color:var(--slate);font-size:0.92rem;margin-top:2px;}

  .enam-page .callout-gold{
    background:var(--navy);
    color:var(--cream);
    padding:28px 26px;
    border-radius:4px;
    margin:12px 0 32px;
  }
  .enam-page .callout-gold .kicker{background:var(--gold);color:var(--navy);}
  .enam-page .callout-gold h3{
    font-family:var(--font-fraunces), serif;
    font-weight:600;
    font-size:1.3rem;
    margin:12px 0 10px;
    color:var(--paper);
  }
  .enam-page .callout-gold p{color:#D9DEEA;font-size:0.98rem;margin-bottom:18px;}
  .enam-page .btn-gold{
    display:inline-block;
    background:var(--gold);
    color:var(--navy);
    font-weight:700;
    padding:12px 22px;
    border-radius:3px;
    text-decoration:none;
    font-size:0.95rem;
    transition:transform 0.15s ease, background 0.15s ease;
  }
  .enam-page .btn-gold:hover{background:#DAB566;}
  .enam-page .btn-gold:focus-visible{outline:3px solid var(--paper); outline-offset:2px;}

  .enam-page .tribunal-grid{
    display:grid;
    grid-template-columns:repeat(auto-fill,minmax(210px,1fr));
    gap:14px;
    margin:8px 0 32px;
  }
  .enam-page .tri-card{
    background:var(--paper);
    border:1px solid var(--rule);
    border-radius:4px;
    padding:16px 16px 18px;
  }
  .enam-page .tri-card .tri-name{
    font-family:var(--font-fraunces), serif;
    font-weight:600;
    color:var(--navy);
    font-size:1.05rem;
    margin-bottom:6px;
  }
  .enam-page .tri-card p{margin:0;font-size:0.85rem;color:var(--slate);}

  .enam-page details{
    border-bottom:1px solid var(--rule);
    padding:14px 0;
  }
  .enam-page summary{
    font-family:var(--font-fraunces), serif;
    font-weight:500;
    color:var(--navy);
    font-size:1.02rem;
    cursor:pointer;
    list-style:none;
    display:flex;
    justify-content:space-between;
    align-items:center;
  }
  .enam-page summary::-webkit-details-marker{display:none;}
  .enam-page summary:after{
    content:'+';
    font-family:var(--font-hanken), sans-serif;
    color:var(--gold);
    font-size:1.3rem;
    font-weight:700;
  }
  .enam-page details[open] summary:after{content:'\\2013';}
  .enam-page details p{margin:12px 0 0; font-size:0.95rem; color:var(--slate);}

  .enam-page .sources{
    font-size:0.82rem;
    color:var(--slate);
    font-style:italic;
    margin:0 0 40px;
  }

  .enam-page footer{
    background:var(--navy);
    color:var(--gold-soft);
    padding:0 0 30px;
    margin-top:20px;
    text-align:center;
    font-size:0.85rem;
  }
  .enam-page footer img{
    width:100%;
    max-width:760px;
    height:auto;
    display:block;
    margin:0 auto;
  }
  .enam-page footer .fbrand{
    font-family:var(--font-fraunces), serif;
    color:var(--paper);
    font-weight:600;
    margin:22px 0 6px;
  }

  @media (max-width:480px){
    .enam-page h1{font-size:1.7rem;}
    .enam-page .article-head{padding:32px 0 22px;}
  }
`;

export default function ResultadoEnam20261Page() {
  return (
    <div className={`${fraunces.variable} ${hankenGrotesk.variable} enam-page`}>
      <style dangerouslySetInnerHTML={{ __html: pageStyles }} />

      <div className="masthead">
        <div className="masthead-inner">
          <div className="brand">
            <img src="/images/logo-ird.png" alt="Instituto IRD" />
          </div>
          <div className="kicker-top">Concursos Jurídicos</div>
        </div>
      </div>

      <main>
        <div className="article-head">
          <div className="enam-badge">
            <img src="/images/logo-enam.png" alt="ENAM 2026.1" />
            <span>ENAM 2026.1</span>
          </div>
          <h1>
            Resultado ENAM 2026.1: saiu a lista de habilitados na prova
            objetiva do 5º Exame Nacional da Magistratura
          </h1>
          <p className="dek">
            A ENFAM divulgou nesta terça-feira o resultado preliminar do 5º
            Exame Nacional da Magistratura. Veja como consultar sua
            habilitação, o prazo de recurso e o que muda a partir de agora.
          </p>
          <div className="byline">
            Instituto IRD <span className="dot"></span> Publicado em 21 de
            julho de 2026
          </div>
        </div>

        <article>
          <p className="lede">
            O resultado preliminar da prova objetiva do 5º Exame Nacional da
            Magistratura (ENAM 2026.1) foi divulgado nesta terça-feira, 21 de
            julho, no Diário Oficial da União (Edição 135, Seção 3, página
            134), pela Escola Nacional de Formação e Aperfeiçoamento de
            Magistrados (ENFAM).
          </p>

          <p>
            O documento traz a relação nominal de todas as pessoas
            examinandas habilitadas, organizada em cinco listas: ampla
            concorrência, pessoas com deficiência (PcD), pessoas negras,
            pessoas indígenas e pessoas quilombolas. Milhares de candidatos e
            candidatas de todo o país que fizeram a prova em 7 de junho
            conferem hoje se seus nomes constam na relação — um passo
            decisivo para quem sonha em vestir a toga.
          </p>

          <h2>Como consultar se seu nome está na lista</h2>
          <ol className="steps">
            <li>
              Acesse o portal oficial de resultados da FGV:{" "}
              <a
                href="https://conhecimento.fgv.br/exames/enam/5exame"
                target="_blank"
                rel="noopener"
              >
                conhecimento.fgv.br/exames/enam/5exame
              </a>
            </li>
            <li>
              Faça login com seu CPF e senha de inscrição para ver o espelho
              da prova e a pontuação individual.
            </li>
            <li>
              Confira também a publicação oficial no Diário Oficial da União
              do dia 21/07/2026 (Seção 3, página 134).
            </li>
          </ol>

          <div className="alert">
            <span className="flag">Prazo curto</span>
            <p>
              Quem quiser recorrer contra o resultado preliminar tem apenas{" "}
              <strong>2 dias úteis</strong> a partir da publicação — 22 e 23
              de julho de 2026 — para protocolar recurso pelo mesmo portal da
              FGV. O mesmo prazo vale para contestar o resultado da
              autodeclaração de pessoas negras.
            </p>
          </div>

          <h2>O que vem depois do resultado preliminar</h2>
          <div className="timeline">
            <div className="tl-item now">
              <div className="tl-date">21/07/2026</div>
              <div className="tl-label">
                Resultado preliminar da prova objetiva
              </div>
            </div>
            <div className="tl-item">
              <div className="tl-date">22–23/07/2026</div>
              <div className="tl-label">Prazo de recursos</div>
            </div>
            <div className="tl-item">
              <div className="tl-date">18/08/2026</div>
              <div className="tl-label">Resultado definitivo</div>
            </div>
            <div className="tl-item">
              <div className="tl-date">24/08/2026</div>
              <div className="tl-label">
                Homologação final do ENAM 2026.1
              </div>
            </div>
            <div className="tl-item">
              <div className="tl-date">Após homologação</div>
              <div className="tl-label">
                Emissão do certificado de habilitação (ENFAM)
              </div>
            </div>
          </div>

          <p>
            Importante: passar no ENAM não é o fim da jornada — é a chave de
            entrada. A partir da homologação, a habilitação vale por 4 anos e
            é pré-requisito obrigatório para se inscrever nos concursos de
            juiz substituto em qualquer tribunal do país (estadual, federal,
            do trabalho, militar ou do DF).
          </p>

          <h2>Parabéns aos habilitados no ENAM 2026.1!</h2>
          <div className="callout-gold">
            <span className="kicker">Para quem foi habilitado</span>
            <h3>Você está no caminho certo</h3>
            <p>
              A alegria é de todos nós aqui no Instituto IRD: cada nome que
              aparece hoje na lista de habilitados é a prova de que método,
              consistência e persistência funcionam. Se você seguiu o
              processo de estudo do IRD até aqui, esse resultado não foi
              acaso — foi disciplina encontrando o momento certo. O próximo
              passo já está logo ali. A partir daqui, é apenas questão de
              tempo e persistência até você ver seu nome também na lista de
              aprovados de um tribunal.
            </p>
          </div>

          <div className="callout-gold">
            <span className="kicker">Para quem não foi habilitado desta vez</span>
            <h3>O próximo ENAM já está no radar</h3>
            <p>
              Não ter sido habilitado agora não apaga o que você já
              construiu até aqui. O edital do ENAM 2026.2 é esperado ainda
              em julho, e no dia 30/07 o Instituto IRD abre uma aula
              gratuita e exclusiva mostrando como estruturar a preparação
              para a próxima prova — o que estudar, como priorizar e como
              transformar essa reta final em aprovação.
            </p>
            <a
              href="https://enam2026-2.institutoird.com.br"
              className="btn-gold"
              target="_blank"
              rel="noopener"
            >
              Garantir vaga no aulão de 30/07
            </a>
          </div>

          <h2>O que mais aconteceu essa semana nos concursos de Magistratura</h2>
          <p>
            Enquanto o resultado do ENAM 2026.1 dominava as buscas, o
            cenário dos concursos de juiz seguiu em movimento em vários
            tribunais do país:
          </p>

          <div className="tribunal-grid">
            <div className="tri-card">
              <div className="tri-name">TJ PE</div>
              <p>
                Edital publicado, banca FGV, 30 vagas + CR. Subsídio inicial
                R$ 35.877,28. Prova em 27/09/2026.
              </p>
            </div>
            <div className="tri-card">
              <div className="tri-name">TJ RS</div>
              <p>
                Regulamento publicado, comissão designada, banca FGV, 30
                vagas previstas.
              </p>
            </div>
            <div className="tri-card">
              <div className="tri-name">TJDFT</div>
              <p>
                Concurso autorizado, banca Cebraspe definida, 20 vagas,
                subsídio inicial R$ 37.765,55.
              </p>
            </div>
            <div className="tri-card">
              <div className="tri-name">TJ BA</div>
              <p>
                Prova objetiva aplicada em 24/05; provas escritas em 02 e
                03/08/2026.
              </p>
            </div>
            <div className="tri-card">
              <div className="tri-name">TJ MG</div>
              <p>
                Inscrições encerradas em abril; organização segue com a
                banca Consulplan.
              </p>
            </div>
            <div className="tri-card">
              <div className="tri-name">TJ PB</div>
              <p>
                Concurso previsto na LDO do estado, sinalizando reposição do
                quadro.
              </p>
            </div>
            <div className="tri-card">
              <div className="tri-name">TJ RN / PI / AL</div>
              <p>Ainda em fase de estudos de viabilidade.</p>
            </div>
            <div className="tri-card">
              <div className="tri-name">TJ AC</div>
              <p>Regulamento publicado (Resolução nº 319/2024).</p>
            </div>
            <div className="tri-card">
              <div className="tri-name">TJ RR</div>
              <p>Em fase de levantamento de custos.</p>
            </div>
            <div className="tri-card">
              <div className="tri-name">TRF2 (RJ/ES)</div>
              <p>
                Autorização aprovada para novo concurso de Juiz Federal
                Substituto.
              </p>
            </div>
            <div className="tri-card">
              <div className="tri-name">ENAM 2026.2</div>
              <p>Edital da próxima edição esperado ainda em julho.</p>
            </div>
          </div>

          <p>
            Em todos os casos acima, vale reforçar: a aprovação no ENAM é
            pré-requisito para a inscrição — inclusive nos tribunais que
            ainda vão publicar edital ao longo do ano.
          </p>

          <p className="sources">
            Fontes consultadas nesta apuração: Diário Oficial da União
            (21/07/2026), portal da FGV/ENFAM e cobertura especializada de
            concursos jurídicos.
          </p>

          <h2>Perguntas frequentes sobre o resultado do ENAM 2026.1</h2>
          <details open>
            <summary>Quando sai o resultado definitivo do ENAM 2026.1?</summary>
            <p>
              O resultado definitivo está previsto para 18 de agosto de
              2026, com homologação final em 24 de agosto de 2026.
            </p>
          </details>
          <details>
            <summary>Onde consulto meu resultado individual?</summary>
            <p>
              No portal conhecimento.fgv.br/exames/enam/5exame, com login de
              CPF e senha de inscrição.
            </p>
          </details>
          <details>
            <summary>
              Passei no ENAM. Já posso me inscrever em concurso de juiz?
            </summary>
            <p>
              Sim, assim que a homologação for publicada (24/08/2026) e o
              certificado de habilitação for emitido pela ENFAM, você pode
              se inscrever em qualquer concurso de magistratura que exija o
              ENAM como pré-requisito.
            </p>
          </details>
          <details>
            <summary>Não fui habilitado. E agora?</summary>
            <p>
              O edital do ENAM 2026.2 é esperado ainda em julho. Já dá para
              começar a se planejar para a próxima edição — e o aulão do
              dia 30/07 foi pensado exatamente para isso.
            </p>
          </details>
        </article>
      </main>

      <footer>
        <img src="/images/banner-ird.png" alt="Instituto IRD - Carreiras Jurídicas" />
        <div className="fbrand">Instituto IRD</div>
        <div>
          Preparação jurídica para Magistratura, Ministério Público e
          Defensoria Pública
        </div>
      </footer>
    </div>
  );
}
