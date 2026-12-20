import GitHubIcon from "@mui/icons-material/GitHub";

const GITHUB_PROFILE = "https://github.com/rodrigograc4";

export default function Footer() {
  return (
    <footer className="mt-24">
      <div className="text-muted mx-auto max-w-7xl px-4 py-6 text-xs sm:px-6">
        <div className="space-y-1 text-center sm:text-left">
          <p>
            PureF1 is an independent fan project and is not affiliated with
            Formula 1, FIA, or Liberty Media.
          </p>
          {/* Atribuição de marcas pedida pelas guidelines da Formula 1. */}
          <p>
            F1, Formula One, Formula 1, FIA Formula One World Championship,
            Grand Prix and related marks are trade marks of Formula One
            Licensing B.V.
          </p>
        </div>

        <div className="mt-4 flex flex-col items-center gap-2 pt-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <p>PureF1 - Minimal F1 Calendar · v{__APP_VERSION__}</p>
          <div className="flex items-center gap-4">
            <span>© {new Date().getFullYear()} Rodrigo Graça</span>
            <a
              href={GITHUB_PROFILE}
              target="_blank"
              rel="noreferrer"
              className="hover:text-accent-dark inline-flex items-center gap-2 transition-colors"
            >
              <GitHubIcon fontSize="inherit" />
              rodrigograc4
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
