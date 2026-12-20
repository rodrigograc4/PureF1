export default function WelcomeText() {
  return (
    <div className="text-muted mt-10 space-y-5 text-lg leading-relaxed text-pretty sm:text-xl">
      <p>
        The official calendar buries every session under sponsor names. PureF1
        strips them out and gives you{" "}
        <strong className="text-ink font-semibold">
          only the sessions you actually want
        </strong>
        . Race days alone, races plus qualifying, or the full weekend with
        practice included.
      </p>

      <p>
        You can <strong className="text-ink font-semibold">add emojis</strong>{" "}
        to event titles for extra flair or keep them clean and minimal, and{" "}
        <strong className="text-ink font-semibold">
          set your own reminder
        </strong>{" "}
        so your calendar nudges you however many minutes before lights out you
        prefer.
      </p>
    </div>
  );
}
