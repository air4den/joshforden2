export interface Link {
  name: string
  url: string
  img: string
}

export interface Experience {
  company: string
  role: string
  state: string
  start_month: string
  start_year: number
  end_month: string | null
  end_year: number | null
  to_present: boolean
  description: string[]
  skills: string[]
  company_img: string
}

export interface Project {
  name: string
  description: string
  url: string
}

export interface SiteData {
  about: {
    name: string
    description: string
    links: Link[]
  }
  experience: Experience[]
  projects: Project[]
}
