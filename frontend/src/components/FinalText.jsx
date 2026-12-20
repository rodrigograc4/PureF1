export default function FinalText() {
  return (
    <div>
      <p className="mb-2">
        Your calendar is built from the official Formula 1 schedule, formatted
        your way:
      </p>
      <ul className="mb-4 list-inside list-disc">
        <li>Clear, readable titles.</li>
        <li>No sponsor names, no clutter.</li>
        <li>Only the sessions you care about.</li>
        <li>Reminders on your terms, or none at all.</li>
      </ul>
      <p className="mb-4">
        Use the checkboxes above to build your setup. You can{" "}
        <strong>subscribe directly</strong> in your favourite calendar app, or{" "}
        <strong>copy the link</strong> and add it manually. It is a live
        subscription, so sessions stay up to date and past ones drop off on
        their own.
      </p>
      <p className="mb-4">
        The <strong>preview</strong> above shows exactly how each event will
        look next to the official one, so you know what you are getting before
        you subscribe.
      </p>
    </div>
  );
}
