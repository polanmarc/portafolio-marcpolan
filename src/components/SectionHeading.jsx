export default function SectionHeading({ eyebrow, title, centered = false }) {
  return <div className={`${centered ? 'text-center mx-auto' : ''} max-w-3xl mb-12`}><span className="text-brand-400 font-mono text-sm uppercase tracking-wider">{eyebrow}</span><h2 className="text-3xl font-bold text-white mt-1">{title}</h2></div>
}
