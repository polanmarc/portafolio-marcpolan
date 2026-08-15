import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import ApiPlayground from './components/ApiPlayground'
import ProjectModal from './components/ProjectModal'
import Toast from './components/Toast'
import { Achievements, Experience, Projects, Skills } from './components/PortfolioSections'

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [toast, setToast] = useState(null)
  const notify = (message, type = 'success') => setToast({ message, type })
  useEffect(() => { if (!toast) return undefined; const timer = window.setTimeout(() => setToast(null), 3000); return () => window.clearTimeout(timer) }, [toast])
  return <><Header /><main><Hero /><section id="about" className="py-16 border-y border-gray-800 bg-darkcard/30"><div className="max-w-4xl mx-auto px-4 text-center"><p className="text-brand-400 font-mono text-sm">Sobre mí</p><h2 className="text-3xl font-bold text-white mt-2">Ingeniería práctica para productos reales</h2><p className="text-gray-400 mt-4 leading-relaxed">Combino desarrollo frontend, backend e integración de servicios para crear soluciones claras, mantenibles y orientadas a negocio.</p></div></section><Achievements /><Experience /><Projects onSelect={setSelectedProject} notify={notify} /><ApiPlayground notify={notify} /><Skills /><section id="presence" className="py-20"><div className="glass-panel p-8 sm:p-12 rounded-3xl text-center max-w-4xl mx-auto"><p className="text-brand-400 font-mono text-sm">Presencia profesional</p><h2 className="text-3xl font-bold text-white mt-3">Hablemos de tu próximo proyecto</h2><p className="text-gray-300 mt-4">Puedes seguir mi actividad técnica y proyectos en estas plataformas.</p><div className="flex flex-wrap justify-center gap-4 mt-7"><a href="https://www.linkedin.com/in/marc-polan-escrich/" target="_blank" rel="noreferrer" className="px-5 py-3 rounded-xl bg-blue-600 text-white"><i className="fa-brands fa-linkedin mr-2" />LinkedIn</a><a href="https://github.com/polanmarc" target="_blank" rel="noreferrer" className="px-5 py-3 rounded-xl bg-gray-800 border border-gray-700 text-white"><i className="fa-brands fa-github mr-2" />GitHub</a></div></div></section></main><footer className="py-8 border-t border-gray-800 text-center text-xs font-mono text-gray-500">© {new Date().getFullYear()} Marc Polan Escrich · <a href="#hero" className="hover:text-gray-300">Volver arriba ↑</a></footer><ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} /><Toast toast={toast} /></>
}
