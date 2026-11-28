export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="py-8 border-t border-border bg-bg">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-mono text-xs text-text-muted">
          © {year} Adhithyaa Sabareeswaran — Built with Next.js
        </span>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          <span className="font-mono text-xs text-text-muted">Available for work</span>
        </div>
      </div>
    </footer>
  );
}
