export default function Contact() {
  return (
    <section id="contact" className="space-y-6 rounded-[2rem] border border-white/10 bg-white/5 p-8">
      <div>
        <p className="text-sm uppercase tracking-[0.4em] text-slate-400">联系方式</p>
        <h2 className="mt-3 text-3xl font-semibold text-white">保持联系</h2>
      </div>
      <p className="max-w-3xl text-base leading-8 text-slate-300">
        如果你对我的项目感兴趣，欢迎通过邮箱或社交媒体联系我。
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <a href="mailto:email@example.com" className="rounded-3xl border border-white/10 bg-slate-950/70 px-6 py-4 text-sm text-slate-200 transition hover:border-cyan-400/40">
          email@example.com
        </a>
        <a href="https://github.com" target="_blank" rel="noreferrer" className="rounded-3xl border border-white/10 bg-slate-950/70 px-6 py-4 text-sm text-slate-200 transition hover:border-cyan-400/40">
          GitHub
        </a>
      </div>
    </section>
  )
}
