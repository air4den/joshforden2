import './style.css'
import data from '../josh.json'
import type { SiteData, Experience } from './types'

const { about, experience, projects } = data as SiteData

function renderJob(job: Experience): string {
  const end = job.to_present ? 'Present' : `${job.end_month} ${job.end_year}`
  return `
    <article class="mb-8">
      <h3 class="font-semibold">${job.role} — ${job.company}, ${job.state}</h3>
      <p class="text-sm">${job.start_month} ${job.start_year} – ${end}</p>
      <ul class="list-disc list-inside mt-2">${job.description.map(b => `<li>${b}</li>`).join('')}</ul>
      <p class="mt-1 text-sm">${job.skills.join(', ')}</p>
    </article>`
}

document.getElementById('view-readme')!.innerHTML = `
  <main class="max-w-2xl mx-auto px-6 py-16">
    <section id="about" class="mb-12">
      <h1 class="text-2xl font-bold mb-2">${about.name}</h1>
      <p class="mb-4">${about.description}</p>
      <nav>${about.links.map(l => `<a href="${l.url}" class="underline mr-4">${l.name}</a>`).join('')}</nav>
    </section>
    <section id="experience" class="mb-12">
      <h2 class="text-xl font-bold mb-6">Experience</h2>
      ${experience.map(renderJob).join('')}
    </section>
    <section id="projects">
      <h2 class="text-xl font-bold mb-6">Projects</h2>
      ${projects.length ? projects.map(p => `<article class="mb-4"><h3 class="font-semibold">${p.name}</h3><p>${p.description}</p></article>`).join('') : '<p>Coming soon.</p>'}
    </section>
  </main>`

const viewReadme = document.getElementById('view-readme')!
const viewTerminal = document.getElementById('view-terminal')!

document.getElementById('btn-readme')!.addEventListener('click', () => {
  viewReadme.classList.remove('hidden')
  viewTerminal.classList.add('hidden')
})

document.getElementById('btn-terminal')!.addEventListener('click', () => {
  viewReadme.classList.add('hidden')
  viewTerminal.classList.remove('hidden')
  document.getElementById('terminal-input')?.focus()
})
