"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Task, Project, TeamMember } from "@/types"
import DatePicker from "@/components/DatePicker"

interface TaskFormProps {
  task?: Task
  tasks: Task[]
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>
  projects: Project[]
  teamMembers: TeamMember[]
  onClose?: () => void
  showAlert?: (message: string, type?: "default" | "destructive") => void
  setIsLoading?: React.Dispatch<React.SetStateAction<boolean>>
}

export default function TaskForm({
  task,
  tasks,
  setTasks,
  projects,
  teamMembers,
  onClose,
  showAlert,
  setIsLoading,
}: TaskFormProps) {
  const [formData, setFormData] = useState<Task>(
    task || {
      id: crypto.randomUUID(),
      description: "",
      projectId: "",
      status: "Pendiente",
      priority: "media",
      userId: "",
      deadline: "",
    }
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading?.(true)

    setTimeout(() => {
      if (task) {
        setTasks(tasks.map((t) => (t.id === task.id ? formData : t)))
        showAlert?.("Tarea actualizada correctamente", "default")
      } else {
        setTasks([...tasks, formData])
        showAlert?.("Tarea creada correctamente", "default")
      }
      setIsLoading?.(false)
      onClose?.()
    }, 800)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-2">
        <Label>Descripción *</Label>
        <Input
          required
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
      </div>

      <div className="grid gap-2">
        <Label>Proyecto</Label>
        <Select value={formData.projectId} onValueChange={(value) => setFormData({ ...formData, projectId: value })}>
          <SelectTrigger>
            <SelectValue placeholder="Selecciona proyecto" />
          </SelectTrigger>
          <SelectContent>
            {projects.map((p) => (
              <SelectItem key={p.id} value={p.id}>
                {p.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-2">
        <Label>Responsable</Label>
        <Select value={formData.userId} onValueChange={(value) => setFormData({ ...formData, userId: value })}>
          <SelectTrigger>
            <SelectValue placeholder="Selecciona miembro" />
          </SelectTrigger>
          <SelectContent>
            {teamMembers.map((m) => (
              <SelectItem key={m.id} value={m.id}>
                {m.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label>Prioridad</Label>
          <Select value={formData.priority} onValueChange={(value) => setFormData({ ...formData, priority: value })}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="baja">Baja</SelectItem>
              <SelectItem value="media">Media</SelectItem>
              <SelectItem value="alta">Alta</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-2">
          <Label>Fecha límite</Label>
          <DatePicker
            value={formData.deadline}
            onChange={(date) => setFormData({ ...formData, deadline: date || "" })}
          />
        </div>
      </div>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onClose}>
          Cancelar
        </Button>
        <Button type="submit">{task ? "Actualizar" : "Crear"}</Button>
      </DialogFooter>
    </form>
  )
}
