export function Footer() {
  return (
    <footer className="py-10 px-5 sm:px-8 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10 pointer-events-auto bg-transparent">
      <div className="flex flex-col items-center sm:items-start text-sm text-white/50">
        <p>© 2023-2026 Reve Banque. All rights reserved.</p>
        <p className="mt-1">Reve Banque is a financial technology company, not a bank. Banking services provided by partner banks.</p>
      </div>
      <div className="flex items-center gap-6">
        <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">Privacy</a>
        <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">Terms</a>
        <a href="#" className="text-sm text-white/50 hover:text-white transition-colors">Security</a>
      </div>
    </footer>
  );
}
