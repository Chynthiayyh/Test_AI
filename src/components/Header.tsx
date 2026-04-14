export default function Header() {
  return (
    <header className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="text-sm uppercase tracking-[0.4em] text-slate-400">
          个人作品集
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
          现代深色风格展示页
        </h1>
      </div>
      <nav className="flex flex-wrap gap-4 text-sm text-slate-300">
        <a href="#about" className="transition hover:text-white">
          关于我
        </a>
        <a href="#projects" className="transition hover:text-white">
          项目
        </a>
        <a href="#contact" className="transition hover:text-white">
          联系
        </a>
      </nav>
    </header>
  )
}
