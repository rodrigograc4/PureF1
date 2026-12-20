// Monta o .ics a pedido a partir de schedule.json.
//
// O schedule.json tem a época inteira, incluindo o que já passou; é aqui que
// os eventos passados são filtrados, para que o ficheiro seja escrito uma vez
// por época e não precise de ser mexido durante o ano.
//
// Não faz pedidos de rede: o schedule entra no bundle da função, por isso
// isto responde sempre, mesmo sem nada lá fora de pé.
//
// As opções vêm do caminho, separadas por hífen e em qualquer ordem. As
// corridas entram sempre, por isso o caminho só diz o que se acrescenta:
//
//   /calendar.ics                                  só corridas
//   /calendar/quali.ics                            + qualificação
//   /calendar/practice-quali-emoji-15min.ics       tudo, com aviso de 15 min
//
// Tokens: `practice`, `quali`, `emoji` e `<N>min`.
import { createHash } from "node:crypto";
import schedule from "../schedule.json" with { type: "json" };

const EMOJI = {
  practice: "🏎️ ",
  qualifying: "⏱️ ",
  race: "🏁 ",
};

const HEADER = [
  "BEGIN:VCALENDAR",
  "VERSION:2.0",
  "PRODID:-//PureF1//F1 Calendar//EN",
  "CALSCALE:GREGORIAN",
  "METHOD:PUBLISH",
  "NAME:PureF1",
  "X-WR-CALNAME:PureF1",
  "X-WR-CALDESC:PureF1 - Minimal F1 Calendar",
  "REFRESH-INTERVAL;VALUE=DURATION:PT12H",
  "X-PUBLISHED-TTL:PT12H",
];

const sessions = [...schedule.sessions].sort(
  (a, b) => Date.parse(a.start) - Date.parse(b.start),
);

const escape = (text) =>
  text.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

// "2026-09-24T08:30:00Z" -> "20260924T083000Z"
const stamp = (iso) => iso.replace(/[-:]/g, "");

/**
 * UID estável e independente da origem dos dados.
 *
 * Inclui a data mas não a hora: se um horário for corrigido dentro do mesmo
 * dia, o evento mantém a identidade e os clientes atualizam-no em vez de o
 * apagarem e recriarem. A data entra porque os dois testes de pré-época
 * repetem os títulos ("Day 1" aparece nas duas semanas).
 */
const uidFor = (session) =>
  createHash("sha1")
    .update(`${schedule.season}|${session.summary}|${session.start.slice(0, 10)}`)
    .digest("hex")
    .slice(0, 20);

const encoder = new TextEncoder();

/** Dobra a linha aos 75 octetos sem partir caracteres UTF-8 (RFC 5545). */
function fold(line) {
  const bytes = encoder.encode(line);
  if (bytes.length <= 75) return line;

  const decoder = new TextDecoder();
  const pieces = [];
  let start = 0;
  let limit = 75;
  while (start < bytes.length) {
    let end = Math.min(start + limit, bytes.length);
    // Recua até ao início de um caractere: continuações são 10xxxxxx.
    while (end > start && end < bytes.length && (bytes[end] & 0xc0) === 0x80) end -= 1;
    pieces.push(decoder.decode(bytes.slice(start, end)));
    start = end;
    limit = 74; // as linhas seguintes levam um espaço à frente
  }
  return pieces.join("\r\n ");
}

function buildIcs({ practice, quali, emoji, alarm }) {
  const now = Date.now();
  const lines = [...HEADER];
  const dtstamp = stamp(new Date().toISOString().replace(/\.\d{3}Z$/, "Z"));

  for (const session of sessions) {
    if (Date.parse(session.end) < now) continue;
    if (session.category === "practice" && !practice) continue;
    if (session.category === "qualifying" && !quali) continue;

    const summary = (emoji ? EMOJI[session.category] ?? "" : "") + session.summary;

    lines.push(
      "BEGIN:VEVENT",
      `UID:${uidFor(session)}@puref1`,
      "SEQUENCE:0",
      `DTSTAMP:${dtstamp}`,
      `DTSTART:${stamp(session.start)}`,
      `DTEND:${stamp(session.end)}`,
      `SUMMARY:${escape(summary)}`,
    );
    if (session.location) lines.push(`LOCATION:${escape(session.location)}`);
    if (alarm > 0) {
      lines.push(
        "BEGIN:VALARM",
        "ACTION:DISPLAY",
        `DESCRIPTION:${escape(summary)}`,
        `TRIGGER:-PT${alarm}M`,
        "END:VALARM",
      );
    }
    lines.push("END:VEVENT");
  }

  lines.push("END:VCALENDAR");
  return lines.map(fold).join("\r\n") + "\r\n";
}

const clampAlarm = (value) => Math.min(Math.max(value || 0, 0), 1440);

/** Lê as opções do caminho, que o rewrite do vercel.json passa em `opts`. */
function readOptions(params) {
  const tokens = (params.get("opts") ?? "")
    .replace(/\.ics$/i, "")
    .toLowerCase()
    .split("-")
    .filter(Boolean);
  const minutes = tokens.find((token) => /^\d+min$/.test(token));

  // Tokens desconhecidos são ignorados: um feed subscrito deve continuar a
  // responder mesmo que o URL tenha uma gralha, em vez de rebentar.
  return {
    practice: tokens.includes("practice"),
    quali: tokens.includes("quali"),
    emoji: tokens.includes("emoji"),
    alarm: minutes ? clampAlarm(parseInt(minutes, 10)) : 0,
  };
}

export default function handler(req, res) {
  const params = new URL(req.url, "http://localhost").searchParams;
  const body = buildIcs(readOptions(params));

  res.setHeader("Content-Type", "text/calendar; charset=utf-8");
  res.setHeader("Content-Disposition", 'attachment; filename="puref1.ics"');
  // A maioria dos pedidos morre na CDN; os clientes de calendário fazem
  // polling agressivo e não vale a pena invocar a função a cada um.
  res.setHeader("Cache-Control", "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400");
  // API do Node em vez dos helpers da Vercel: funciona igual nos dois sítios.
  res.statusCode = 200;
  res.end(body);
}
