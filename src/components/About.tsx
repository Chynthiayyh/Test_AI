import { skills } from '../data/skills'

export default function About() {
  return (
    <section id="about" className="space-y-6 rounded-[2rem] border border-white/10 bg-white/5 p-8">
      <div>
        <p className="text-sm uppercase tracking-[0.4em] text-slate-400">关于我</p>
        <h2 className="mt-3 text-3xl font-semibold text-white">我是谁</h2>
      </div>
      <p className="max-w-3xl text-base leading-8 text-slate-300">
        我专注于构建简洁、现代且可复用的个人作品集界面。使用 React + TypeScript + Tailwind CSS，不断优化
        移动端适配和视觉体验。
      </p>
      <div>
        <h3 className="text-lg font-semibold text-white">技能</h3>
        <div className="mt-4 flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span key={skill} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
