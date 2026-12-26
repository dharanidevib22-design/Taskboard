'use client'
//useclient
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { useProjects } from './project-context.jsx'
import Link from 'next/link'

//const projects = [
  //{ name: 'Website Redesign', total: 8, completed: 3 },
  //{ name: 'Mobile App', total: 12, completed: 7 },
  //{ name: 'Marketing Plan', total: 5, completed: 2 },
//]



export default function Home() {
  const { projects, addProject, updateProject, deleteProject } = useProjects()

  const [projectName, setProjectName] = useState('')
  const [showForm, setShowForm] = useState(false)

  const totalTasks = projects.reduce(
    (sum, project) => sum + project.total,
    0
  )

  const completedTasks = projects.reduce(
    (sum, project) => sum + project.completed,
    0
  )

  const pendingTasks = totalTasks - completedTasks

  return (
    <main className="min-h-screen bg-muted/40 p-6 md:p-10">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">TaskBoard</p>
            <h1 className="text-3xl font-bold">Dashboard</h1>
          </div>
          <Button onClick={() => setShowForm(true)}>New project</Button>
        </header>

        {showForm && (
  <form
    className="flex gap-2"
    onSubmit={(event) => {
      event.preventDefault()
      const name = projectName.trim()

      if (!name) return

      addProject(name)
      setProjectName('')
      setShowForm(false)
    }}
  >
    <Input
      value={projectName}
      onChange={(event) => setProjectName(event.target.value)}
      placeholder="Project name"
      aria-label="Project name"
    />
    <Button type="submit">Create</Button>
  </form>
)}

        <section className="grid gap-4 sm:grid-cols-3">
          <SummaryCard title="Projects" value={projects.length} />
          <SummaryCard title="Total tasks" value={totalTasks} />
          <SummaryCard title="Completed tasks" value={completedTasks} />
          <SummaryCard title="Pending tasks" value={pendingTasks} />
        </section>

        <section>
          <h2 className="mb-4 text-xl font-semibold">Your projects</h2>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <Card key={project.name}>
                <CardHeader>
                  <CardTitle>{project.name}</CardTitle>
                  <CardDescription>
                    {project.completed} of {project.total} tasks completed
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-2 rounded-full bg-muted">
                  <div
                     className="h-2 rounded-full bg-primary"
                     style={{
                         width: project.total
                            ? `${(project.completed / project.total) * 100}%`
                             : '0%',
                            }}
                            />
                          </div>
                </CardContent>
                <CardFooter>
                  <Link
  className="text-sm font-medium underline underline-offset-4"
  href={`/projects/${project.id}`}
>
  Open project
</Link>
                  <Button
  variant="outline"
  onClick={() => {
    const newName = window.prompt('Enter the project name', project.name)

    if (!newName?.trim()) return

    updateProject(project.id, newName.trim())
  }}
>
  Edit project
</Button>
                  <Button
                   variant="outline"
                    onClick={() => deleteProject(project.id)}
  >
    Delete project
  </Button>

</CardFooter>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

function SummaryCard({ title, value }) {
  return (
    <Card>
      <CardHeader>
        <CardDescription>{title}</CardDescription>
        <CardTitle className="text-3xl">{value}</CardTitle>
      </CardHeader>
    </Card>
  )
}