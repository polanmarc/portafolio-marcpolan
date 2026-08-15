import { useState } from 'react'

const links = [['about', 'Sobre mí'], ['achievements', 'Logros'], ['experience', 'Trayectoria'], ['projects', 'Proyectos'], ['api-portal', 'REST API'], ['skills', 'Stack']]

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return <header className="fixed inset-x-0 top-0 z-50 glass-nav border-b border-gray-800/80">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
      <a href="#hero" className="flex items-center gap-3 group"><span className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-emerald-400 flex items-center justify-center font-mono font-bold text-black">MP</span><span className="hidden sm:block"><b className="text-white">Marc Polan Escrich</b><small className="block font-mono text-brand-400">Software Engineer</small></span></a>
      <nav className="hidden lg:flex items-center gap-6 text-sm">{links.map(([id, label]) => <a key={id} href={`#${id}`} className="text-gray-300 hover:text-brand-400">{label}</a>)}</nav>
      <div className="hidden md:flex gap-3 text-gray-400"><a href="https://github.com/polanmarc" target="_blank" rel="noreferrer" aria-label="GitHub"><i className="fa-brands fa-github text-xl" /></a><a href="https://www.linkedin.com/in/marc-polan-escrich/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><i className="fa-brands fa-linkedin text-xl" /></a></div>
      <button onClick={() => setOpen(!open)} className="lg:hidden text-gray-300 p-2" aria-label="Abrir menú"><i className={`fa-solid ${open ? 'fa-xmark' : 'fa-bars'} text-xl`} /></button>
    </div>
    {open && <nav className="lg:hidden bg-darkcard border-t border-gray-800 px-6 py-5 grid gap-4">{links.map(([id, label]) => <a onClick={close} key={id} href={`#${id}`} className="text-gray-300 hover:text-brand-400">{label}</a>)}</nav>}
  </header>
}
