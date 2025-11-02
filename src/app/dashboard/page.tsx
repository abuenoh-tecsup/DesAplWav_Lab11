"use client";

import { useState, useMemo } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";

// Formularios externos
import ProjectForm from "@/components/forms/ProjectForm";
import TeamMemberForm from "@/components/forms/TeamMemberForm";
import TaskForm from "@/components/forms/TaskForm";

// Tipos
import { Project, TeamMember, Task } from "@/types";

// Datos iniciales
const initialProjects: Project[] = [
  {
    id: "p1",
    title: "E-commerce Platform",
    description: "Plataforma de comercio electrónico con Next.js",
    status: "En progreso",
    progress: 65,
    category: "web",
    priority: "high",
    teamMembers: ["u1", "u2"],
    createdAt: "2025-10-01",
  },
  {
    id: "p2",
    title: "Mobile App",
    description: "Aplicación móvil con React Native",
    status: "En revisión",
    progress: 90,
    category: "mobile",
    priority: "medium",
    teamMembers: ["u3"],
    createdAt: "2025-09-15",
  },
  {
    id: "p3",
    title: "Dashboard Analytics",
    description: "Panel de análisis con visualizaciones",
    status: "Planificado",
    progress: 20,
    category: "web",
    priority: "low",
    teamMembers: ["u4"],
    createdAt: "2025-10-10",
  },
];

const initialTeamMembers: TeamMember[] = [
  {
    id: "u1",
    userId: "USR001",
    name: "María García",
    email: "maria@example.com",
    role: "Frontend Developer",
    position: "Senior",
    birthdate: "1990-05-15",
    phone: "+51 999 888 777",
    projectId: ["p1"],
    isActive: true,
  },
  {
    id: "u2",
    userId: "USR002",
    name: "Juan Pérez",
    email: "juan@example.com",
    role: "Backend Developer",
    position: "Mid",
    birthdate: "1992-08-20",
    phone: "+51 988 777 666",
    projectId: ["p1"],
    isActive: true,
  },
  {
    id: "u3",
    userId: "USR003",
    name: "Ana López",
    email: "ana@example.com",
    role: "UI/UX Designer",
    position: "Senior",
    birthdate: "1988-03-10",
    phone: "+51 977 666 555",
    projectId: ["p2"],
    isActive: false,
  },
  {
    id: "u4",
    userId: "USR004",
    name: "Carlos Ruiz",
    email: "carlos@example.com",
    role: "DevOps Engineer",
    position: "Senior",
    birthdate: "1991-11-25",
    phone: "+51 966 555 444",
    projectId: ["p3"],
    isActive: true,
  },
];

const initialTasks: Task[] = [
  {
    id: "t1",
    description: "Implementar autenticación",
    projectId: "p1",
    status: "En progreso",
    priority: "high",
    userId: "u1",
    deadline: "2025-11-15",
  },
  {
    id: "t2",
    description: "Diseñar pantalla de perfil",
    projectId: "p2",
    status: "Pendiente",
    priority: "medium",
    userId: "u3",
    deadline: "2025-11-20",
  },
  {
    id: "t3",
    description: "Configurar CI/CD",
    projectId: "p3",
    status: "Completado",
    priority: "high",
    userId: "u4",
    deadline: "2025-11-10",
  },
  {
    id: "t4",
    description: "Optimizar queries SQL",
    projectId: "p1",
    status: "En progreso",
    priority: "urgent",
    userId: "u2",
    deadline: "2025-11-12",
  },
];

export default function DashboardPage() {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [teamMembers, setTeamMembers] =
    useState<TeamMember[]>(initialTeamMembers);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [settings, setSettings] = useState({
    emailNotifications: true,
    darkMode: false,
    autoSave: true,
    language: "es",
  });

  const [currentPage, setCurrentPage] = useState(1);
  const tasksPerPage = 5;

  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  const [alertType, setAlertType] = useState<"default" | "destructive">(
    "default"
  );

  const [isLoading, setIsLoading] = useState(false);

  const showAlert = (
    message: string,
    type: "default" | "destructive" = "default"
  ) => {
    setAlertMessage(message);
    setAlertType(type);
    setTimeout(() => setAlertMessage(null), 3000); // desaparece en 3 segundos
  };

  // Métricas
  const metrics = useMemo(() => {
    const completedTasks = tasks.filter(
      (t) => t.status === "Completado"
    ).length;
    const activeMembers = teamMembers.filter((m) => m.isActive).length;
    const totalHours = projects.reduce((acc, p) => acc + p.progress, 0);

    return {
      totalProjects: projects.length,
      completedTasks,
      totalHours: Math.round(totalHours * 3.24),
      activeMembers,
    };
  }, [projects, tasks, teamMembers]);

  // Paginación
  const indexOfLastTask = currentPage * tasksPerPage;
  const indexOfFirstTask = indexOfLastTask - tasksPerPage;
  const currentTasks = tasks.slice(indexOfFirstTask, indexOfLastTask);
  const totalPages = Math.ceil(tasks.length / tasksPerPage);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            Dashboard de Proyectos
          </h1>
          <p className="text-slate-600">
            Gestiona tus proyectos y tareas con shadcn/ui
          </p>
        </div>

        {alertMessage && (
          <Alert variant={alertType} className="mb-4">
            <AlertDescription>{alertMessage}</AlertDescription>
          </Alert>
        )}

        {isLoading && (
          <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
            <Spinner className="w-12 h-12 text-primary" />
          </div>
        )}

        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList>
            <TabsTrigger value="overview">Resumen</TabsTrigger>
            <TabsTrigger value="projects">Proyectos</TabsTrigger>
            <TabsTrigger value="team">Equipo</TabsTrigger>
            <TabsTrigger value="tasks">Tareas</TabsTrigger>
            <TabsTrigger value="settings">Configuración</TabsTrigger>
          </TabsList>

          {/* RESUMEN */}
          <TabsContent value="overview" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Total Proyectos",
                  value: metrics.totalProjects,
                  subtitle: "Proyectos activos",
                },
                {
                  title: "Tareas Completadas",
                  value: metrics.completedTasks,
                  subtitle: `De ${tasks.length} tareas totales`,
                },
                {
                  title: "Horas Trabajadas",
                  value: `${metrics.totalHours}h`,
                  subtitle: "Estimado acumulado",
                },
                {
                  title: "Miembros Activos",
                  value: metrics.activeMembers,
                  subtitle: `De ${teamMembers.length} miembros`,
                },
              ].map((m, i) => (
                <Card key={i}>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium">
                      {m.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{m.value}</div>
                    <p className="text-xs text-muted-foreground">
                      {m.subtitle}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Actividad Reciente</CardTitle>
                <CardDescription>Últimas tareas actualizadas</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {tasks.slice(0, 4).map((task) => {
                  const user = teamMembers.find((m) => m.id === task.userId);
                  const project = projects.find((p) => p.id === task.projectId);
                  return (
                    <div key={task.id} className="flex items-center gap-4">
                      <Avatar>
                        <AvatarFallback>{user?.name[0] || "U"}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <p className="text-sm font-medium">
                          {user?.name || "Usuario"}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {task.status}{" "}
                          <span className="font-medium">
                            {task.description}
                          </span>{" "}
                          en {project?.title}
                        </p>
                      </div>
                      <Badge>{task.status}</Badge>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </TabsContent>

          {/* PROYECTOS */}
          <TabsContent value="projects" className="space-y-4">
            <div className="flex justify-end">
              <Dialog>
                <DialogTrigger asChild>
                  <Button>Nuevo Proyecto</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[525px]">
                  <DialogHeader>
                    <DialogTitle>Crear Nuevo Proyecto</DialogTitle>
                    <DialogDescription>
                      Completa la información del proyecto
                    </DialogDescription>
                  </DialogHeader>
                  <ProjectForm
                    projects={projects}
                    setProjects={setProjects}
                    teamMembers={teamMembers}
                    setTeamMembers={setTeamMembers}
                    onClose={() => {}}
                    showAlert={showAlert}
                    setIsLoading={setIsLoading}
                  />
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <Card key={project.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">
                          {project.title}
                        </CardTitle>
                        <CardDescription>{project.description}</CardDescription>
                      </div>
                      <Badge
                        variant={
                          project.status === "Completado"
                            ? "default"
                            : project.status === "En revisión"
                            ? "secondary"
                            : "outline"
                        }
                      >
                        {project.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div>
                        <div className="flex items-center justify-between text-sm mb-2">
                          <span className="text-muted-foreground">
                            Progreso
                          </span>
                          <span className="font-medium">
                            {project.progress}%
                          </span>
                        </div>
                        <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary"
                            style={{
                              width: `${project.progress}%`,
                            }}
                          />
                        </div>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">
                          Miembros: {project.teamMembers.length}
                        </span>
                        <Badge variant="outline">{project.priority}</Badge>
                      </div>
                      <div className="flex gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              size="sm"
                              variant="outline"
                              className="flex-1"
                            >
                              Ver Detalles
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>{project.title}</DialogTitle>
                              <DialogDescription>
                                {project.description}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-2">
                              <p>
                                <strong>Estado:</strong> {project.status}
                              </p>
                              <p>
                                <strong>Categoría:</strong> {project.category}
                              </p>
                              <p>
                                <strong>Prioridad:</strong> {project.priority}
                              </p>
                              <p>
                                <strong>Progreso:</strong> {project.progress}%
                              </p>
                              <p>
                                <strong>Creado:</strong> {project.createdAt}
                              </p>
                              <p>
                                <strong>Equipo:</strong>{" "}
                                {project.teamMembers
                                  .map(
                                    (id) =>
                                      teamMembers.find((m) => m.id === id)?.name
                                  )
                                  .join(", ")}
                              </p>
                            </div>
                          </DialogContent>
                        </Dialog>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="sm" variant="ghost">
                              Editar
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Editar Proyecto</DialogTitle>
                            </DialogHeader>
                            <ProjectForm
                              project={project}
                              projects={projects}
                              setProjects={setProjects}
                              teamMembers={teamMembers}
                              setTeamMembers={setTeamMembers}
                              onClose={() => {}}
                              showAlert={showAlert}
                              setIsLoading={setIsLoading}
                            />
                          </DialogContent>
                        </Dialog>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => {
                            if (confirm("¿Eliminar este proyecto?")) {
                              setIsLoading(true);
                              setTimeout(()=>{
                                setProjects(
                                  projects.filter((p) => p.id !== project.id)
                                );
                                showAlert(
                                  "Proyecto eliminado correctamente",
                                  "destructive"
                                );
                                setIsLoading(false);
                              }, 800);
                            }
                          }}
                        >
                          Eliminar
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* EQUIPO */}
          <TabsContent value="team" className="space-y-4">
            <div className="flex justify-end">
              <Dialog>
                <DialogTrigger asChild>
                  <Button>Nuevo Miembro</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[525px]">
                  <DialogHeader>
                    <DialogTitle>Agregar Miembro</DialogTitle>
                  </DialogHeader>
                  <TeamMemberForm
                    teamMembers={teamMembers}
                    setTeamMembers={setTeamMembers}
                    projects={projects}
                    onClose={() => {}}
                    showAlert={showAlert}
                    setIsLoading={setIsLoading}
                  />
                </DialogContent>
              </Dialog>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Miembros del Equipo</CardTitle>
                <CardDescription>
                  Gestiona los miembros y sus roles
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {teamMembers.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <Avatar>
                        <AvatarFallback>
                          {member.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">{member.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {member.role} - {member.position}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {member.email} | {member.phone}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={member.isActive ? "default" : "secondary"}
                      >
                        {member.isActive ? "Activo" : "Inactivo"}
                      </Badge>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button size="sm" variant="outline">
                            Editar
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Editar Miembro</DialogTitle>
                          </DialogHeader>
                          <TeamMemberForm
                            member={member}
                            teamMembers={teamMembers}
                            setTeamMembers={setTeamMembers}
                            projects={projects}
                            onClose={() => {}}
                            showAlert={showAlert}
                            setIsLoading={setIsLoading}
                          />
                        </DialogContent>
                      </Dialog>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => {
                          if (confirm("¿Eliminar este miembro?")) {
                            setIsLoading(true);
                            setTimeout(()=>{
                              setTeamMembers(
                                teamMembers.filter((m) => m.id !== member.id)
                              );
                              showAlert(
                                "Miembro eliminado correctamente",
                                "destructive"
                              );
                              setIsLoading(false);
                            }, 800);
                          }
                        }}
                      >
                        Eliminar
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* TAREAS */}
          <TabsContent value="tasks" className="space-y-4">
            <div className="flex justify-end">
              <Dialog>
                <DialogTrigger asChild>
                  <Button>Nueva Tarea</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Crear Nueva Tarea</DialogTitle>
                  </DialogHeader>
                  <TaskForm
                    tasks={tasks}
                    setTasks={setTasks}
                    projects={projects}
                    teamMembers={teamMembers}
                    showAlert={showAlert}
                    setIsLoading={setIsLoading}
                  />
                </DialogContent>
              </Dialog>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Gestión de Tareas</CardTitle>
                <CardDescription>Administra todas las tareas</CardDescription>
              </CardHeader>
              <CardContent>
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
                      const user = teamMembers.find(
                        (m) => m.id === task.userId
                      );
                      const project = projects.find(
                        (p) => p.id === task.projectId
                      );
                      return (
                        <TableRow key={task.id}>
                          <TableCell className="font-medium">
                            {task.description}
                          </TableCell>
                          <TableCell>{project?.title || "N/A"}</TableCell>
                          <TableCell>
                            <Badge>{task.status}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                task.priority === "urgent"
                                  ? "destructive"
                                  : task.priority === "high"
                                  ? "default"
                                  : "outline"
                              }
                            >
                              {task.priority}
                            </Badge>
                          </TableCell>
                          <TableCell>{user?.name || "N/A"}</TableCell>
                          <TableCell>{task.deadline}</TableCell>
                          <TableCell className="text-right space-x-2">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button variant="ghost" size="sm">
                                  Editar
                                </Button>
                              </DialogTrigger>
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>Editar Tarea</DialogTitle>
                                </DialogHeader>
                                <TaskForm
                                  task={task}
                                  tasks={tasks}
                                  setTasks={setTasks}
                                  projects={projects}
                                  teamMembers={teamMembers}
                                  showAlert={showAlert}
                                  setIsLoading={setIsLoading}
                                />
                              </DialogContent>
                            </Dialog>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => {
                                if (confirm("¿Eliminar esta tarea?")) {
                                  setIsLoading(true);
                                  setTimeout(()=>{
                                    setTasks(
                                      tasks.filter((t) => t.id !== task.id)
                                    );
                                    showAlert(
                                      "Tarea eliminada correctamente",
                                      "destructive"
                                    );
                                    setIsLoading(false);
                                  },800);
                                }
                              }}
                            >
                              Eliminar
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
                <div className="mt-4">
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious
                          onClick={() =>
                            setCurrentPage(Math.max(1, currentPage - 1))
                          }
                        />
                      </PaginationItem>
                      {Array.from({
                        length: totalPages,
                      }).map((_, i) => (
                        <PaginationItem key={i}>
                          <PaginationLink
                            isActive={currentPage === i + 1}
                            onClick={() => setCurrentPage(i + 1)}
                          >
                            {i + 1}
                          </PaginationLink>
                        </PaginationItem>
                      ))}
                      <PaginationItem>
                        <PaginationNext
                          onClick={() =>
                            setCurrentPage(
                              Math.min(totalPages, currentPage + 1)
                            )
                          }
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* CONFIGURACIÓN */}
          <TabsContent value="settings" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Preferencias</CardTitle>
                <CardDescription>Configura tu experiencia</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  {
                    id: "emailNotifications",
                    label: "Notificaciones por correo",
                    desc: "Recibe alertas por email",
                    value: settings.emailNotifications,
                  },
                  {
                    id: "darkMode",
                    label: "Modo oscuro",
                    desc: "Interfaz oscura",
                    value: settings.darkMode,
                  },
                  {
                    id: "autoSave",
                    label: "Auto-guardado",
                    desc: "Guarda automáticamente",
                    value: settings.autoSave,
                  },
                ].map((opt) => (
                  <div
                    key={opt.id}
                    className="flex items-center justify-between"
                  >
                    <div>
                      <Label htmlFor={opt.id}>{opt.label}</Label>
                      <p className="text-sm text-muted-foreground">
                        {opt.desc}
                      </p>
                    </div>
                    <Switch
                      id={opt.id}
                      checked={opt.value}
                      onCheckedChange={(val) =>
                        setSettings({
                          ...settings,
                          [opt.id]: val,
                        })
                      }
                    />
                  </div>
                ))}
                <div>
                  <Label>Idioma</Label>
                  <Select
                    value={settings.language}
                    onValueChange={(lang) =>
                      setSettings({
                        ...settings,
                        language: lang,
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona idioma" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="es">Español</SelectItem>
                      <SelectItem value="en">Inglés</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            <Alert>
              <AlertDescription>
                Los cambios se guardarán automáticamente.
              </AlertDescription>
            </Alert>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
