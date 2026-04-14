export type Project = {
  id: string
  title: string
  description: string
  stack: string[]
  url: string
  image: string
}

export const projects: Project[] = [
  {
    id: 'portfolio-01',
    title: '个人作品集演示',
    description: '一个响应式作品集网站，展示项目、技能和联系方式，兼容移动端。',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    url: 'https://example.com',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop',
  },
  {
    id: 'portfolio-02',
    title: '数据可视化仪表板',
    description: '使用 D3.js 和 React 构建的交互式数据可视化仪表板，支持多种图表类型。',
    stack: ['React', 'D3.js', 'TypeScript', 'Chart.js'],
    url: 'https://example.com/dashboard',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop',
  },
]
