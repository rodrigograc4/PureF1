import { useState } from "react";
import ContentCopyIcon from "@mui/icons-material/ContentCopy";
import CheckIcon from "@mui/icons-material/Check";

const DEFAULT_ALARM = 15;
const MAX_ALARM = 1440; // um dia; acima disso a função corta na mesma

// GP de Portugal de 2027, em hora local. Rever quando mudar a época.
const EXAMPLES = {
  practice: { emoji: "🏎️", session: "Practice 1", time: "13:30 - 14:30" },
  quali: { emoji: "⏱️", session: "Qualifying", time: "16:00 - 17:00" },
  race: { emoji: "🏁", session: "Race", time: "15:00 - 17:00" },
};

export default function Subscribe() {
  const [emoji, setEmoji] = useState(false);
  const [practice, setPractice] = useState(false);
  const [quali, setQuali] = useState(false);
  const [alarm, setAlarm] = useState(false);
  const [alarmMinutes, setAlarmMinutes] = useState(String(DEFAULT_ALARM));

  const [copied, setCopied] = useState(false);

  const example = practice
    ? EXAMPLES.practice
    : quali
      ? EXAMPLES.quali
      : EXAMPLES.race;

  // O campo pode estar vazio enquanto se escreve; aí vale o valor por omissão.
  const minutes = Math.min(
    Math.max(parseInt(alarmMinutes, 10) || DEFAULT_ALARM, 1),
    MAX_ALARM,
  );

  // As corridas entram sempre, por isso o caminho só nomeia o que se
  // acrescenta: calendar/practice-quali-emoji-15min.ics
  const buildPath = () => {
    const parts = [];
    if (practice) parts.push("practice");
    if (quali) parts.push("quali");
    if (emoji) parts.push("emoji");
    if (alarm) parts.push(`${minutes}min`);
    return parts.length ? `calendar/${parts.join("-")}.ics` : "calendar.ics";
  };

  const path = buildPath();
  const host =
    typeof window === "undefined"
      ? "puref1.rodrigograc4.com"
      : window.location.host;
  const webcalUrl = `webcal://${host}/${path}`;

  const handleQualiChange = (checked) => {
    setQuali(checked);
    // If quali is being unchecked, also uncheck practice
    if (!checked && practice) {
      setPractice(false);
    }
  };

  const handleSubscribe = () => {
    window.location.href = webcalUrl;
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(webcalUrl);
    setCopied(true);
    // Volta para o ícone de copiar após 3 segundos
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="flex flex-col justify-between gap-8 md:flex-row md:gap-4">
      {/* Checkboxes and File Selection */}
      <div className="flex w-full flex-col gap-6 md:w-1/2">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="emoji"
              checked={emoji}
              onChange={(e) => setEmoji(e.target.checked)}
              className="border-light-gray text-accent accent-accent h-5 w-5 rounded"
            />
            <label htmlFor="emoji" className="">
              Emoji ⚡
            </label>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="practice"
              checked={practice}
              onChange={(e) => setPractice(e.target.checked)}
              disabled={!quali}
              className="border-light-gray text-accent accent-accent h-5 w-5 rounded disabled:cursor-not-allowed disabled:opacity-50"
            />
            <label
              htmlFor="practice"
              className={` ${!quali ? "text-light-gray" : "text-text"}`}
            >
              Practice Sessions 🏎️
            </label>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="quali"
              checked={quali}
              onChange={(e) => handleQualiChange(e.target.checked)}
              className="border-light-gray text-accent accent-accent h-5 w-5 rounded"
            />
            <label htmlFor="quali" className="">
              Qualifying ⏱️
            </label>
          </div>

          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={true}
              disabled
              className="border-light-gray accent-accent h-5 w-5 cursor-not-allowed rounded"
            />
            <label className="text-text">Races 🏁</label>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <input
              type="checkbox"
              id="alarm"
              checked={alarm}
              onChange={(e) => setAlarm(e.target.checked)}
              className="border-light-gray text-accent accent-accent h-5 w-5 rounded"
            />
            <label htmlFor="alarm">Reminder 🔔</label>
            <input
              type="number"
              min="1"
              max={MAX_ALARM}
              value={alarmMinutes}
              disabled={!alarm}
              onChange={(e) => setAlarmMinutes(e.target.value)}
              onBlur={() => setAlarmMinutes(String(minutes))}
              aria-label="Minutes before each session"
              className="border-light-gray w-20 rounded border px-2 py-1 disabled:cursor-not-allowed disabled:opacity-50"
            />
            <span className={alarm ? "text-text" : "text-light-gray"}>
              minutes before
            </span>
          </div>
        </div>

        <div className="border-light-gray border-t pt-4">
          <div className="mb-4">
            <h3 className="text-muted mb-2">Your calendar link:</h3>
            <div className="bg-surface relative flex items-center justify-between rounded-lg p-3">
              {/* Mostra o URL inteiro, que é exatamente o que o botão copia.
                  O min-w-0 é o que permite ao truncate funcionar dentro de um
                  flex: sem ele o item nunca encolhe abaixo do seu conteúdo. */}
              <code className="min-w-0 flex-1 truncate pr-2" title={webcalUrl}>
                {webcalUrl}
              </code>

              <button
                onClick={handleCopy}
                aria-label="Copy calendar link"
                className="group hover:bg-light-gray/40 relative ml-2 shrink-0 rounded p-1 transition-colors"
              >
                {copied ? (
                  <CheckIcon
                    fontSize="small"
                    className="scale-110 text-green-600 transition-transform duration-300"
                  />
                ) : (
                  <ContentCopyIcon
                    fontSize="small"
                    className="text-muted transition-transform duration-300"
                  />
                )}

                {/* Tooltip. Só a partir de md: não cabe em ecrãs estreitos e,
                    mesmo invisível, alargava a página; e hover não existe em
                    ecrãs táteis. */}
                {!copied && (
                  <span className="bg-text pointer-events-none absolute right-0 bottom-full mb-2 hidden rounded px-2 py-1 text-sm whitespace-nowrap text-white opacity-0 transition-opacity group-hover:opacity-100 md:block">
                    Copy the URL to add it manually to your calendar
                  </span>
                )}
              </button>
            </div>
          </div>

          <button
            onClick={handleSubscribe}
            className="bg-accent hover:bg-accent-dark w-full rounded-lg px-4 py-2 font-bold text-white transition-colors duration-200"
          >
            Subscribe to Calendar
          </button>
        </div>
      </div>

      {/* Calendar Preview */}
      <div className="flex w-full max-w-[360px] flex-col justify-between gap-4">
        <div>
          <p className="mb-2 font-bold">PureF1</p>
          <div className="bg-accent flex flex-col rounded-lg text-white">
            <div className="p-3">
              <p className="font-bold">
                {emoji && `${example.emoji} `}F1 Portuguese GP -{" "}
                {example.session}
              </p>
              <p>Portugal</p>
              <p>{example.time}</p>
            </div>
          </div>
        </div>
        <div>
          <p className="mb-2 font-bold">Original Calendar</p>
          <div className="bg-accent flex flex-col rounded-lg text-white">
            <div className="p-3">
              <p className="font-bold">
                🏁 FORMULA 1 MSC CRUISES GRANDE PRÉMIO DE PORTUGAL 2027 - Race
              </p>
              <p>Portugal</p>
              <p>{EXAMPLES.race.time}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
