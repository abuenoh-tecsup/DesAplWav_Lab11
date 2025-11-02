"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import type { TeamMember, Project } from "@/types"
import DatePicker from "../DatePicker"

interface TeamMemberFormProps {
  member?: TeamMember
  teamMembers: TeamMember[]
  setTeamMembers: React.Dispatch<React.SetStateAction<TeamMember[]>>
  projects: Project[]
  onClose?: () => void
  showAlert?: (message: string, type?: "default" | "destructive") => void
  setIsLoading?: React.Dispatch<React.SetStateAction<boolean>>
}

export default function TeamMemberForm({
  member,
  teamMembers,
  setTeamMembers,
  projects,
  onClose,
  showAlert,
  setIsLoading,
}: TeamMemberFormProps) {
  const [formData, setFormData] = useState<TeamMember>(
    member || {
      id: crypto.randomUUID(),
      userId: "",
      name: "",
      email: "",
      role: "Miembro",
      position: "",
      birthdate: "",
      phone: "",
      projectId: [],
      isActive: true,
    }
  )

  const toggleProject = (id: string) => {
    setFormData((prev) => ({
      ...prev,
      projectId: prev.projectId.includes(id)
        ? prev.projectId.filter((pid) => pid !== id)
        : [...prev.projectId, id],
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading?.(true)

    setTimeout(() => {
      if (member) {
        setTeamMembers(teamMembers.map((m) => (m.id === member.id ? formData : m)))
        showAlert?.("Miembro actualizado correctamente", "default")
      } else {
        setTeamMembers([...teamMembers, formData])
        showAlert?.("Miembro agregado correctamente", "default")
      }

      setIsLoading?.(false)
      onClose?.()
    }, 800)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-2">
        <Label>ID de Usuario</Label>
        <Input value={formData.userId} onChange={(e) => setFormData({ ...formData, userId: e.target.value })} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label>Nombre *</Label>
          <Input required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
        </div>

        <div className="grid gap-2">
          <Label>Email *</Label>
          <Input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label>Rol</Label>
          <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
            <SelectTrigger><SelectValue placeholder="Selecciona un rol" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Administrador">Administrador</SelectItem>
              <SelectItem value="Líder">Líder</SelectItem>
              <SelectItem value="Miembro">Miembro</SelectItem>
              <SelectItem value="Colaborador">Colaborador</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-2">
          <Label>Puesto</Label>
          <Input value={formData.position} onChange={(e) => setFormData({ ...formData, position: e.target.value })} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label>Fecha de nacimiento</Label>
          <DatePicker value={formData.birthdate} onChange={(date) => setFormData({ ...formData, birthdate: date || "" })} />
        </div>

        <div className="grid gap-2">
          <Label>Teléfono</Label>
          <Input value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
        </div>
      </div>

      <div className="grid gap-2">
        <Label>Proyectos asignados</Label>
        <div className="space-y-1 border p-2 rounded-md">
          {projects.length === 0 ? (
            <p className="text-sm text-muted-foreground">No hay proyectos disponibles</p>
          ) : (
            projects.map((p) => (
              <div key={p.id} className="flex items-center space-x-2">
                <Checkbox id={p.id} checked={formData.projectId.includes(p.id)} onCheckedChange={() => toggleProject(p.id)} />
                <Label htmlFor={p.id}>{p.title}</Label>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <Checkbox id="isActive" checked={formData.isActive} onCheckedChange={(checked) => setFormData({ ...formData, isActive: !!checked })} />
        <Label htmlFor="isActive">Activo</Label>
      </div>

      <DialogFooter>
        <Button type="button" variant="outline" onClick={onClose}>Cancelar</Button>
        <Button type="submit">{member ? "Actualizar" : "Agregar"}</Button>
      </DialogFooter>
    </form>
  )
}
