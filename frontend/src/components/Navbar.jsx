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

// Altura partilhada pelo wordmark e pelos botões, para ficarem exatamente
// iguais. Está aqui em cima para não haver hipótese de divergirem.
const CONTROL_HEIGHT = "h-8 sm:h-9";

const buttonClass = `${CONTROL_HEIGHT} items-center rounded-full px-3 text-xs font-bold whitespace-nowrap transition-colors duration-200 sm:px-4 sm:text-sm`;

export default function Navbar({ onSubscribeClick }) {
  // Calculado no cliente e não durante o render inicial, para que uma página
  // servida da cache não fique com a corrida errada.
  const [nextRace, setNextRace] = useState(null);

  useEffect(() => {
    setNextRace(getNextRace());
  }, []);

  return (
    <nav className="fixed top-0 z-50 w-full">
      {/* Parte fixa */}
      <div className="bg-text">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
          {/* Icone - Lado esquerdo */}
          <div className="flex min-w-0 items-center">
            {/* Mesma altura dos botões; o py dá ar ao desenho, que vem
                encostado às margens do PNG. */}
            <img
              src="/wordmark.png"
              alt="PureF1"
              className={`${CONTROL_HEIGHT} w-auto shrink-0 object-contain py-1 sm:py-1.5`}
            />
          </div>

          {/* Botoes - Lado direito */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            {/* Faz exatamente o mesmo que o Subscribe; em ecrãs estreitos
                não cabem os dois e não se perde nada em esconder este. */}
            <button
              className={`${buttonClass} hidden bg-white/15 text-white hover:bg-white/25 sm:inline-flex`}
              onClick={onSubscribeClick}
            >
              Add Manually
            </button>
            <button
              className={`${buttonClass} bg-accent hover:bg-accent-dark inline-flex text-white`}
              onClick={onSubscribeClick}
            >
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Barra com próxima corrida */}
      <div className="border-light-gray bg-surface border-b">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
          {/* Texto - Lado esquerdo */}
          <p className="hidden md:block">
            A minimal F1 calendar, built your way
          </p>

          {/* Próxima corrida - Lado direito */}
          {nextRace ? (
            <div className="flex min-w-0 items-center gap-2 text-sm sm:gap-4 sm:text-base">
              {/* "Next Race" cede primeiro: o país e as datas é que importam. */}
              <p className="hidden whitespace-nowrap sm:block">🏁 Next Race</p>
              <p className="truncate font-bold">{nextRace.location}</p>
              <p className="bg-bg shrink-0 rounded-lg px-2 py-1 text-sm font-bold whitespace-nowrap shadow-sm">
                {nextRace.dates}
              </p>
            </div>
          ) : (
            // Fora de época, ou o schedule.json ainda não tem o ano novo.
            <div className="flex min-w-0 items-center">
              <p className="text-muted truncate text-sm sm:text-base">
                🏁 Season complete - see you next year
              </p>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
