const Strong = ({ children }) => (
  <strong className="text-ink font-semibold">{children}</strong>
);

export default function FinalText() {
  return (
    <div className="text-muted space-y-6 text-[17px] leading-relaxed text-pretty">
      <div className="space-y-3">
        <p className="text-ink">
          Your calendar follows every Formula 1 weekend, formatted your way:
        </p>
        <ul className="space-y-1.5">
          {[
            "Clear, readable titles.",
            "No sponsor names, no clutter.",
            "Only the sessions you care about.",
            "Reminders on your terms, or none at all.",
          ].map((item) => (
            <li key={item} className="flex gap-3">
              <span
                aria-hidden="true"
                className="bg-accent mt-[0.7em] size-1.5 shrink-0 rounded-full"
              ></span>
              {item}
            </li>
          ))}
        </ul>
      </div>
      <p>
        Use the switches above to build your setup. You can{" "}
        <Strong>subscribe directly</Strong> in your favourite calendar app, or{" "}
        <Strong>copy the link</Strong> and add it manually. It is a live
        subscription, so sessions stay up to date and past ones drop off on
        their own.
      </p>
      <p>
        The <Strong>preview</Strong> above shows exactly how each event will
        look next to the official one, so you know what you are getting before
        you subscribe.
      </p>
    </div>
  );
}
