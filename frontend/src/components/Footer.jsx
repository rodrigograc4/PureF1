import GitHubIcon from "@mui/icons-material/GitHub";

const GITHUB_PROFILE = "https://github.com/rodrigograc4";

export default function Footer() {
  return (
    <footer className="bg-mist text-muted text-xs leading-relaxed">
      <div className="page-width py-8">
        <div className="border-hairline space-y-1 border-b pb-4">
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

        <div className="flex flex-col gap-2 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p>PureF1 - Minimal F1 Calendar · v{__APP_VERSION__}</p>
          <div className="flex items-center gap-4">
            <span>© {new Date().getFullYear()} Rodrigo Graça</span>
            <a
              href={GITHUB_PROFILE}
              target="_blank"
              rel="noreferrer"
              className="hover:text-ink inline-flex items-center gap-1.5 transition-colors"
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
