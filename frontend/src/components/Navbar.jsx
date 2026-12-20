import { useEffect, useState } from "react";

import schedule from "../../../schedule.json";

const fmtDay = (date) => date.toLocaleDateString("en-GB", { day: "2-digit" });
const fmtMonth = (date) => date.toLocaleDateString("en-GB", { month: "short" });

/** "24 - 26 Sept", ou "30 Oct - 1 Nov" quando o fim de semana muda de mês. */
function formatRange(from, to) {
  // Comparado em hora local, que é a mesma em que as datas são escritas.
  const sameMonth =
    from.getMonth() === to.getMonth() &&
    from.getFullYear() === to.getFullYear();

  return sameMonth
    ? `${fmtDay(from)} - ${fmtDay(to)} ${fmtMonth(to)}`
    : `${fmtDay(from)} ${fmtMonth(from)} - ${fmtDay(to)} ${fmtMonth(to)}`;
}

// A sprint também é uma corrida; o que interessa aqui é o GP a sério.
const races = schedule.sessions
  .filter((s) => s.summary.endsWith(" - Race"))
  .sort((a, b) => Date.parse(a.start) - Date.parse(b.start));

function getNextRace() {
  const now = Date.now();
  const next = races.find((s) => Date.parse(s.start) > now);
  if (!next) return null;

  // O fim de semana começa dois dias antes da corrida (sexta).
  const race = new Date(next.start);
  const start = new Date(race);
  start.setUTCDate(start.getUTCDate() - 2);

  return {
    name: next.summary,
    location: next.location,
    dates: formatRange(start, race),
  };
}

export default function Navbar({ onSubscribeClick }) {
  // Calculado no cliente e não durante o render inicial, para que uma página
  // servida da cache não fique com a corrida errada.
  const [nextRace, setNextRace] = useState(null);

  useEffect(() => {
    setNextRace(getNextRace());
  }, []);

  // Como a da app web do Savestated: barra de 64px a toda a largura, em vidro
  // escuro, com o conteúdo alinhado à largura da página.
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-[rgb(28_28_30/0.72)] backdrop-blur-[20px] backdrop-saturate-[1.6]">
      {/* No telemóvel é flex (o centro encolhe); a partir de sm é uma grelha
          de três colunas, para a próxima corrida ficar mesmo ao centro. */}
      <nav className="page-width flex h-16 items-center justify-between gap-3 text-[17px] font-medium sm:grid sm:grid-cols-[1fr_auto_1fr] sm:gap-4">
        <img
          src="/wordmark.png"
          alt="PureF1"
          className="h-3.5 w-auto shrink-0 justify-self-start min-[400px]:h-4 sm:h-[18px]"
        />

        {/* Numa linha só, com altura fixa: se o país e a data não couberem
              (telemóveis estreitos, países longos), a data passa para uma
              segunda linha que fica escondida, em vez de cortar o país. */}
        <div className="flex h-5 min-w-0 flex-wrap content-start items-center justify-center gap-x-2 overflow-hidden text-[13px] leading-5 sm:gap-x-3 sm:text-[15px]">
          {nextRace ? (
            <>
              <span className="text-ink/70 hidden whitespace-nowrap lg:inline">
                🏁 Next Race
              </span>
              <span className="truncate font-semibold">
                {nextRace.location}
              </span>
              <span className="shrink-0 rounded-full bg-white/10 px-2 py-0.5 text-[12px] leading-4 whitespace-nowrap tabular-nums sm:px-2.5 sm:text-[13px]">
                {nextRace.dates}
              </span>
            </>
          ) : (
            // Fora de época, ou o schedule.json ainda não tem o ano novo.
            <span className="text-ink/70 truncate">
              🏁 Season complete
              <span className="hidden sm:inline"> - see you next year</span>
            </span>
          )}
        </div>

        <button
          className="text-muted hover:text-ink shrink-0 justify-self-end text-[15px] font-normal whitespace-nowrap transition-colors"
          onClick={onSubscribeClick}
        >
          Subscribe
        </button>
      </nav>
    </header>
  );
}
