export type Project = {
  id: string
  title: string
  description: string
  status: string
  progress: number
  category: string
  priority: string
  teamMembers: string[]
  createdAt: string
}

export type TeamMember = {
  id: string
  userId: string
  name: string
  email: string
  role: string
  position: string
  birthdate: string
  phone: string
  projectId: string[]
  isActive: boolean
}

export type Task = {
  id: string
  description: string
  projectId: string
  status: string
  priority: string
  userId: string
  deadline: string
}
