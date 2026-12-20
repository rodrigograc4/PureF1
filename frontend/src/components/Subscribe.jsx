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
    <div className="bg-panel grid gap-12 rounded-[28px] p-6 sm:p-10 md:grid-cols-[minmax(0,1fr)_300px] md:gap-14 lg:p-12">
      {/* Opções e link */}
      <div className="min-w-0">
        <ul className="divide-hairline/70 divide-y">
          <Option
            id="emoji"
            label="Emoji ⚡"
            checked={emoji}
            onChange={setEmoji}
          />
          <Option
            id="practice"
            label="Practice Sessions 🏎️"
            checked={practice}
            onChange={setPractice}
            disabled={!quali}
          />
          <Option
            id="quali"
            label="Qualifying ⏱️"
            checked={quali}
            onChange={handleQualiChange}
          />
          {/* As corridas entram sempre: ligado e bloqueado. */}
          <Option id="races" label="Races 🏁" checked disabled />
          <Option
            id="alarm"
            label="Reminder 🔔"
            checked={alarm}
            onChange={setAlarm}
          >
            <span className="flex items-center gap-2">
              <input
                type="number"
                min="1"
                max={MAX_ALARM}
                value={alarmMinutes}
                disabled={!alarm}
                onChange={(e) => setAlarmMinutes(e.target.value)}
                onBlur={() => setAlarmMinutes(String(minutes))}
                aria-label="Minutes before each session"
                className="border-hairline bg-field w-16 rounded-lg border px-2 py-1 text-center tabular-nums disabled:cursor-not-allowed disabled:opacity-40"
              />
              <span className={alarm ? "text-ink" : "text-muted"}>
                minutes before
              </span>
            </span>
          </Option>
        </ul>

        <div className="mt-8">
          <h3 className="text-muted mb-2 text-sm">Your calendar link:</h3>
          <div className="bg-field flex items-center rounded-xl py-2 pr-2 pl-4">
            {/* Mostra o URL inteiro, que é exatamente o que o botão copia.
                O min-w-0 é o que permite ao truncate funcionar dentro de um
                flex: sem ele o item nunca encolhe abaixo do seu conteúdo. */}
            <code
              className="min-w-0 flex-1 truncate font-mono text-sm"
              title={webcalUrl}
            >
              {webcalUrl}
            </code>

            <button
              onClick={handleCopy}
              aria-label="Copy calendar link"
              className="group relative ml-2 shrink-0 rounded-lg p-1.5 transition-colors hover:bg-white/10"
            >
              {copied ? (
                <CheckIcon fontSize="small" className="text-green-500" />
              ) : (
                <ContentCopyIcon fontSize="small" className="text-muted" />
              )}

              {/* Tooltip. Só a partir de md: não cabe em ecrãs estreitos e,
                  mesmo invisível, alargava a página; e hover não existe em
                  ecrãs táteis. */}
              {!copied && (
                <span className="bg-field text-ink pointer-events-none absolute right-0 bottom-full mb-2 hidden rounded-lg px-2.5 py-1.5 text-xs whitespace-nowrap opacity-0 transition-opacity group-hover:opacity-100 md:block">
                  Copy the URL to add it manually to your calendar
                </span>
              )}
            </button>
          </div>

          <button
            onClick={handleSubscribe}
            className="bg-accent hover:bg-accent-dark mt-4 w-full rounded-full px-5 py-3 text-[17px] font-medium text-white transition-colors"
          >
            Subscribe to Calendar
          </button>
        </div>
      </div>

      {/* Pré-visualização, como um evento no calendário */}
      <div className="flex flex-col gap-8 md:pt-2">
        <div>
          <p className="mb-3 text-sm font-semibold">PureF1</p>
          <CalendarEvent
            title={`${emoji ? `${example.emoji} ` : ""}F1 Portuguese GP - ${example.session}`}
            time={example.time}
          />
        </div>
        <div>
          <p className="text-muted mb-3 text-sm font-semibold">
            Original Calendar
          </p>
          <CalendarEvent
            title="🏁 FORMULA 1 MSC CRUISES GRANDE PRÉMIO DE PORTUGAL 2027 - Race"
            time={EXAMPLES.race.time}
          />
        </div>
      </div>
    </div>
  );
}

/** Uma linha de definição com interruptor, ao estilo do iOS. */
function Option({ id, label, checked, onChange, disabled = false, children }) {
  return (
    <li className="flex min-h-[60px] flex-wrap items-center gap-x-4 gap-y-2 py-3">
      <label
        htmlFor={id}
        className={`text-[17px] ${disabled && !checked ? "text-muted" : ""}`}
      >
        {label}
      </label>
      {/* Em ecrãs estreitos o extra (os minutos) desce para baixo da linha,
          para o interruptor ficar sempre ao lado do nome. */}
      {children && (
        <span className="order-last basis-full sm:order-none sm:basis-auto">
          {children}
        </span>
      )}
      <input
        id={id}
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        readOnly={!onChange}
        onChange={onChange ? (e) => onChange(e.target.checked) : undefined}
        className="switch ml-auto"
      />
    </li>
  );
}

/** Um evento como aparece no Calendário: barra de cor e fundo tingido. */
function CalendarEvent({ title, time }) {
  return (
    <div className="border-accent bg-accent/15 rounded-lg border-l-4 px-3 py-2.5">
      <p className="text-accent-soft text-[15px] leading-snug font-semibold">
        {title}
      </p>
      <p className="text-muted mt-0.5 text-sm">Portugal</p>
      <p className="text-muted text-sm tabular-nums">{time}</p>
    </div>
  );
}
