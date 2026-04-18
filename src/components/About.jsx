import { motion } from 'framer-motion'
import { portfolio } from '../data/portfolio'

const stats = [
  { value: '2+', label: 'Years Experience' },
  { value: '10+', label: 'Projects Built' },
  { value: '5+', label: 'Tech Stacks' },
  { value: '∞', label: 'Cups of Coffee' },
]

export default function About() {
  return (
    <section id="about" className="py-24 bg-gray-950">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-indigo-400 text-sm font-mono tracking-widest uppercase mb-3">
            About Me
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Who I Am</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-14 items-center">
          {/* Left: Bio + Links */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="flex justify-center mb-6">
              <img
                src="/Profile.jpeg"
                alt={portfolio.name}
                className="w-32 h-32 rounded-2xl object-cover object-top border border-gray-700"
              />
            </div>
            <p className="text-gray-400 text-base leading-relaxed mb-8">{portfolio.bio}</p>
            <div className="flex flex-wrap gap-3">
              <a
                href={portfolio.github}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-lg bg-gray-800/60 border border-gray-700 text-gray-300 text-sm font-medium hover:border-indigo-500/50 hover:text-indigo-400 transition-all duration-200"
              >
                GitHub Profile →
              </a>
              <a
                href={portfolio.linkedin}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-lg bg-gray-800/60 border border-gray-700 text-gray-300 text-sm font-medium hover:border-indigo-500/50 hover:text-indigo-400 transition-all duration-200"
              >
                LinkedIn →
              </a>
              <a
                href={portfolio.instagram}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-lg bg-gray-800/60 border border-gray-700 text-gray-300 text-sm font-medium hover:border-indigo-500/50 hover:text-indigo-400 transition-all duration-200"
              >
                Instagram →
              </a>
            </div>
          </motion.div>

          {/* Right: Stats + Terminal */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-5"
          >
            {/* Stats */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="p-5 rounded-xl bg-gray-900/60 border border-gray-800/60 text-center hover:border-indigo-500/30 transition-colors duration-200"
                >
                  <div
                    className="text-3xl font-bold mb-1"
                    style={{
                      background: 'linear-gradient(135deg, #818cf8, #a78bfa)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      backgroundClip: 'text',
                    }}
                  >
                    {stat.value}
                  </div>
                  <div className="text-gray-500 text-xs">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Terminal code block */}
            <div className="rounded-xl bg-gray-900/80 border border-gray-800 overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 bg-gray-800/40 border-b border-gray-700/40">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
                <span className="ml-3 text-gray-500 text-xs font-mono">about.js</span>
              </div>
              <pre className="p-5 text-sm font-mono leading-loose overflow-x-auto">
                <span className="text-violet-400">const </span>
                <span className="text-blue-300">chhanda</span>
                <span className="text-gray-400"> = </span>
                <span className="text-gray-300">{'{'}</span>
                {'\n'}
                <span className="text-gray-500">{'  '}</span>
                <span className="text-red-300">role</span>
                <span className="text-gray-400">: </span>
                <span className="text-green-400">&quot;Full Stack Dev&quot;</span>
                <span className="text-gray-400">,</span>
                {'\n'}
                <span className="text-gray-500">{'  '}</span>
                <span className="text-red-300">loves</span>
                <span className="text-gray-400">: </span>
                <span className="text-yellow-300">[</span>
                <span className="text-green-400">&quot;React&quot;</span>
                <span className="text-gray-400">, </span>
                <span className="text-green-400">&quot;Node&quot;</span>
                <span className="text-gray-400">, </span>
                <span className="text-green-400">&quot;APIs&quot;</span>
                <span className="text-yellow-300">]</span>
                <span className="text-gray-400">,</span>
                {'\n'}
                <span className="text-gray-500">{'  '}</span>
                <span className="text-red-300">available</span>
                <span className="text-gray-400">: </span>
                <span className="text-orange-400">true</span>
                {'\n'}
                <span className="text-gray-300">{'}'}</span>
              </pre>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
