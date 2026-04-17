import { motion } from 'framer-motion'
import { portfolio } from '../data/portfolio'

const categoryIcons = {
  Frontend: '🎨',
  Backend: '⚙️',
  Database: '🗄️',
  'DevOps & Tools': '🛠️',
}

export default function Skills() {
  return (
    <section id="skills" className="py-24" style={{ background: 'rgba(17, 24, 39, 0.4)' }}>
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
            My Stack
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Skills &amp; Technologies
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Tools and technologies I use to build full-stack products end-to-end.
          </p>
        </motion.div>

        {/* Skill category cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {portfolio.skills.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 rounded-2xl bg-gray-900/80 border border-gray-800/60 hover:border-indigo-500/30 transition-all duration-300 group"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-lg bg-gray-800/80 border border-gray-700/50 flex items-center justify-center text-lg">
                  {categoryIcons[group.category]}
                </div>
                <h3 className="text-white font-semibold text-sm">{group.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded-full text-xs font-medium border transition-colors duration-200"
                    style={{
                      background: 'rgba(99, 102, 241, 0.08)',
                      borderColor: 'rgba(99, 102, 241, 0.2)',
                      color: '#a5b4fc',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
