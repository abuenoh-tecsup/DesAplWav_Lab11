"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import type { Project, TeamMember } from "@/types"

interface ProjectFormProps {
  project?: Project
  projects: Project[]
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>
  teamMembers: TeamMember[]
  setTeamMembers: React.Dispatch<React.SetStateAction<TeamMember[]>>
  onClose?: () => void
  showAlert?: (message: string, type?: "default" | "destructive") => void
  setIsLoading?: React.Dispatch<React.SetStateAction<boolean>>
}

export default function ProjectForm({
  project,
  projects,
  setProjects,
  teamMembers,
  setTeamMembers,
  onClose,
  showAlert,
  setIsLoading,
}: ProjectFormProps) {
  const [formData, setFormData] = useState<Project>(
    project || {
      id: crypto.randomUUID(),
      title: "",
      description: "",
      status: "Planificado",
      progress: 0,
      category: "",
      priority: "",
      teamMembers: [],
      createdAt: new Date().toISOString().split("T")[0],
    }
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading?.(true)

    setTimeout(() => {
        if (project) {
        setProjects(projects.map((p) => (p.id === project.id ? formData : p)))
        showAlert?.("Proyecto actualizado correctamente", "default")
        } else {
        setProjects([...projects, formData])
        showAlert?.("Proyecto creado correctamente", "default")
        }

        setTeamMembers((prev) =>
        prev.map((m) => {
            const isInProject = formData.teamMembers.includes(m.id)
            const alreadyHas = m.projectId.includes(formData.id)
            if (isInProject && !alreadyHas) return { ...m, projectId: [...m.projectId, formData.id] }
            if (!isInProject && alreadyHas) return { ...m, projectId: m.projectId.filter((pid) => pid !== formData.id) }
            return m
        })
        )
        onClose?.()
        setIsLoading?.(false)
    }, 800)
    }


  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-2">
        <Label>Nombre del Proyecto *</Label>
        <Input
          required
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />
      </div>

      <div className="grid gap-2">
        <Label>Descripción</Label>
        <Input
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label>Categoría *</Label>
          <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
            <SelectTrigger><SelectValue placeholder="Selecciona" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="web">Desarrollo Web</SelectItem>
              <SelectItem value="mobile">Desarrollo Mobile</SelectItem>
              <SelectItem value="design">Diseño</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label>Prioridad *</Label>
          <Select value={formData.priority} onValueChange={(value) => setFormData({ ...formData, priority: value })}>
            <SelectTrigger><SelectValue placeholder="Selecciona" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Baja</SelectItem>
              <SelectItem value="medium">Media</SelectItem>
              <SelectItem value="high">Alta</SelectItem>
              <SelectItem value="urgent">Urgente</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label>Estado</Label>
          <Select value={formData.status} onValueChange={(value) => setFormData({ ...formData, status: value })}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Planificado">Planificado</SelectItem>
              <SelectItem value="En progreso">En progreso</SelectItem>
              <SelectItem value="En revisión">En revisión</SelectItem>
              <SelectItem value="Completado">Completado</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label>Progreso (%)</Label>
          <Input
            type="number"
            min="0"
            max="100"
            value={formData.progress}
            onChange={(e) => setFormData({ ...formData, progress: parseInt(e.target.value) || 0 })}
          />
        </div>
      </div>

      <div className="grid gap-2">
        <Label>Miembros del equipo</Label>
        <div className="border rounded-md p-3 max-h-48 overflow-y-auto space-y-1">
          {teamMembers.length > 0 ? teamMembers.map((m) => (
            <div key={m.id} className="flex items-center space-x-2">
              <Checkbox
                checked={formData.teamMembers.includes(m.id)}
                onCheckedChange={(checked) => {
                  const updated = checked ? [...formData.teamMembers, m.id] : formData.teamMembers.filter((id) => id !== m.id)
                  setFormData({ ...formData, teamMembers: updated })
                }}
              />
              <Label>{m.name}</Label>
            </div>
          )) : <p className="text-sm text-muted-foreground italic">No hay miembros disponibles</p>}
        </div>
      </div>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onClose}>Cancelar</Button>
        <Button type="submit">{project ? "Actualizar" : "Crear"}</Button>
      </DialogFooter>
    </form>
  )
}
