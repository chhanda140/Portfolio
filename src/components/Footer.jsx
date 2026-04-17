import { portfolio } from '../data/portfolio'

export default function Footer() {
  return (
    <footer
      className="py-8 border-t"
      style={{ background: '#030712', borderColor: 'rgba(31, 41, 55, 0.5)' }}
    >
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div
            className="w-7 h-7 rounded-md flex items-center justify-center"
            style={{
              background: 'rgba(99, 102, 241, 0.15)',
              border: '1px solid rgba(99, 102, 241, 0.3)',
            }}
          >
            <span className="text-indigo-400 font-bold text-xs">CB</span>
          </div>
          <span className="text-gray-500 text-sm">{portfolio.name}</span>
        </div>

        {/* Copyright */}
        <p className="text-gray-600 text-sm order-last sm:order-none">
          © {new Date().getFullYear()} · Built with React &amp; Tailwind CSS
        </p>

        {/* Links */}
        <div className="flex items-center gap-5">
          <a
            href={portfolio.github}
            target="_blank"
            rel="noreferrer"
            className="text-gray-600 hover:text-gray-400 text-sm transition-colors duration-200"
          >
            GitHub
          </a>
          <a
            href={portfolio.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-gray-600 hover:text-gray-400 text-sm transition-colors duration-200"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}
