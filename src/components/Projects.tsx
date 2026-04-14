import { projects } from '../data/projects'

export default function Projects() {
  return (
    <section id="projects" className="space-y-6 rounded-[2rem] border border-white/10 bg-white/5 p-8">
      <div>
        <p className="text-sm uppercase tracking-[0.4em] text-slate-400">项目展示</p>
        <h2 className="mt-3 text-3xl font-semibold text-white">精选项目</h2>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article key={project.id} className="group overflow-hidden rounded-3xl border border-white/10 bg-slate-950/70 transition hover:-translate-y-1 hover:border-cyan-400/40 hover:shadow-lg">
            <div className="aspect-video overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="h-full w-full object-cover transition group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-white">{project.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="rounded-full bg-gradient-to-r from-purple-500/20 to-cyan-400/20 border border-purple-500/30 px-3 py-1 text-xs text-slate-200">
                    {tech}
                  </span>
                ))}
              </div>
              <a href={project.url} target="_blank" rel="noreferrer" className="mt-6 inline-flex rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 px-5 py-2 text-sm font-medium text-slate-950 transition hover:opacity-90 hover:shadow-md">
                查看项目
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
