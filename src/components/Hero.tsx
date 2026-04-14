export default function Hero() {
  return (
    <section className="rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-[0_28px_80px_-40px_rgba(255,255,255,0.45)] backdrop-blur-xl">
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
        <div className="flex-shrink-0">
          <img
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
            alt="头像"
            className="h-32 w-32 rounded-full border-4 border-gradient-to-r from-purple-500 to-cyan-400 object-cover shadow-lg"
          />
        </div>
        <div className="flex-1 text-center sm:text-left">
          <p className="text-sm uppercase tracking-[0.4em] text-slate-400">
            你好，我是
          </p>
          <h2 className="mt-3 bg-gradient-to-r from-white to-slate-300 bg-clip-text text-5xl font-semibold text-transparent sm:text-6xl">
            你的名字
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
            这是一个基于 React + TypeScript + Tailwind CSS 的作品集模板，
            采用深色主题和响应式布局，适合展示个人项目和技能。
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 sm:justify-start">
            <span className="rounded-full bg-gradient-to-r from-purple-500 to-cyan-400 px-4 py-2 text-sm font-medium text-black">
              Web 开发
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
              动画效果
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
              移动端适配
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

