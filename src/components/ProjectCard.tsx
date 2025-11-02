"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"

type Project = {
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

type TeamMember = {
  id: string
  name: string
}

type ProjectCardProps = {
  project: Project
  teamMembers: TeamMember[]
  onEdit: (project: Project) => void
  onDelete: (projectId: string) => void
}

export function ProjectCard({ project, teamMembers, onEdit, onDelete }: ProjectCardProps) {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg">{project.title}</CardTitle>
            <CardDescription>{project.description}</CardDescription>
          </div>
          <Badge variant={
            project.status === "Completado" ? "default" : 
            project.status === "En revisión" ? "secondary" : "outline"
          }>
            {project.status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div>
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-muted-foreground">Progreso</span>
              <span className="font-medium">{project.progress}%</span>
            </div>
            <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary transition-all" 
                style={{ width: `${project.progress}%` }} 
              />
            </div>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Miembros: {project.teamMembers.length}</span>
            <Badge variant="outline">{project.priority}</Badge>
          </div>
          <div className="flex gap-2">
            <Dialog>
              <DialogTrigger asChild>
                <Button size="sm" variant="outline" className="flex-1">
                  Ver Detalles
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{project.title}</DialogTitle>
                  <DialogDescription>{project.description}</DialogDescription>
                </DialogHeader>
                <div className="space-y-3">
                  <div><strong>Estado:</strong> {project.status}</div>
                  <div><strong>Categoría:</strong> {project.category}</div>
                  <div><strong>Prioridad:</strong> {project.priority}</div>
                  <div><strong>Progreso:</strong> {project.progress}%</div>
                  <div><strong>Creado:</strong> {project.createdAt}</div>
                  <div>
                    <strong>Equipo:</strong>{" "}
                    {project.teamMembers
                      .map(id => teamMembers.find(m => m.id === id)?.name)
                      .filter(Boolean)
                      .join(", ") || "Sin asignar"}
                  </div>
                </div>
              </DialogContent>
            </Dialog>
            <Button size="sm" variant="ghost" onClick={() => onEdit(project)}>
              Editar
            </Button>
            <Button 
              size="sm" 
              variant="destructive" 
              onClick={() => {
                if (confirm("¿Eliminar este proyecto?")) {
                  onDelete(project.id)
                }
              }}
            >
              Eliminar
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}