"use client"

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination"

type Task = {
  id: string
  description: string
  projectId: string
  status: string
  priority: string
  userId: string
  deadline: string
}

type Project = {
  id: string
  title: string
}

type TeamMember = {
  id: string
  name: string
}

type TasksTableProps = {
  tasks: Task[]
  projects: Project[]
  teamMembers: TeamMember[]
  currentPage: number
  tasksPerPage: number
  onPageChange: (page: number) => void
  onEdit: (task: Task) => void
  onDelete: (taskId: string) => void
}

export function TasksTable({ 
  tasks, 
  projects, 
  teamMembers, 
  currentPage, 
  tasksPerPage,
  onPageChange,
  onEdit,
  onDelete
}: TasksTableProps) {
  const indexOfLastTask = currentPage * tasksPerPage
  const indexOfFirstTask = indexOfLastTask - tasksPerPage
  const currentTasks = tasks.slice(indexOfFirstTask, indexOfLastTask)
  const totalPages = Math.ceil(tasks.length / tasksPerPage)

  return (
    <div className="space-y-4">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Tarea</TableHead>
              <TableHead>Proyecto</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead>Prioridad</TableHead>
              <TableHead>Asignado a</TableHead>
              <TableHead>Fecha límite</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {currentTasks.map((task) => {
              const user = teamMembers.find(m => m.id === task.userId)
              const project = projects.find(p => p.id === task.projectId)
              return (
                <TableRow key={task.id}>
                  <TableCell className="font-medium">{task.description}</TableCell>
                  <TableCell>{project?.title || "N/A"}</TableCell>
                  <TableCell>
                    <Badge variant={
                      task.status === "Completado" ? "default" : 
                      task.status === "En progreso" ? "secondary" : "outline"
                    }>
                      {task.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={
                      task.priority === "urgent" ? "destructive" : 
                      task.priority === "high" ? "default" : 
                      task.priority === "medium" ? "secondary" : "outline"
                    }>
                      {task.priority === "urgent" ? "Urgente" : 
                       task.priority === "high" ? "Alta" : 
                       task.priority === "medium" ? "Media" : "Baja"}
                    </Badge>
                  </TableCell>
                  <TableCell>{user?.name || "N/A"}</TableCell>
                  <TableCell>{task.deadline}</TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button variant="ghost" size="sm" onClick={() => onEdit(task)}>
                      Editar
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => {
                        if (confirm("¿Eliminar esta tarea?")) {
                          onDelete(task.id)
                        }
                      }}
                    >
                      Eliminar
                    </Button>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>

      {totalPages > 1 && (
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious 
                onClick={() => onPageChange(Math.max(1, currentPage - 1))}
                className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
              />
            </PaginationItem>
            {[...Array(totalPages)].map((_, i) => (
              <PaginationItem key={i}>
                <PaginationLink
                  onClick={() => onPageChange(i + 1)}
                  isActive={currentPage === i + 1}
                  className="cursor-pointer"
                >
                  {i + 1}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext
                onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
                className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      )}
    </div>
  )
}