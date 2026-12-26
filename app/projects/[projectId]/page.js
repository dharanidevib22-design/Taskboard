'use client'


import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useProjects } from '../../project-context.jsx'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
//import { Badge } from '@/components/ui/badge'
//import { Suspense, useState } from 'react'
import { Suspense, useMemo, useState } from 'react'

function ProjectPageContent() {
  const { projectId } = useParams()
  const { projects, addTask, updateTask, deleteTask } = useProjects()
  const [showForm, setShowForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [priorityFilter, setPriorityFilter] = useState('All')
  

  const project = projects.find((item) => item.id === projectId)

  const filteredTasks = useMemo(() => {
  if (!project) return []

  return project.tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase())

    const matchesStatus =
      statusFilter === 'All' || task.status === statusFilter

    const matchesPriority =
      priorityFilter === 'All' || task.priority === priorityFilter

    return matchesSearch && matchesStatus && matchesPriority
  })
}, [project, searchTerm, statusFilter, priorityFilter])

  if (!project) {
    return (
      <main className="space-y-4 p-8">
        <h1 className="text-2xl font-bold">Project not found</h1>
        <Link href="/">Back to dashboard</Link>
      </main>
    )
  }
    
    
  

  function handleSubmit(event) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)

    addTask(project.id, {
      title: formData.get('title'),
      description: formData.get('description'),
      priority: formData.get('priority'),
      dueDate: formData.get('dueDate'),
    })

    event.currentTarget.reset()
    setShowForm(false)
  }

  

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-6 md:p-10">
      <Link href="/" className="text-sm underline">
        ← Back to dashboard
      </Link>

      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">Project</p>
          <h1 className="text-3xl font-bold">{project.name}</h1>
        </div>

        <Button onClick={() => setShowForm((open) => !open)}>
          {showForm ? 'Cancel' : 'Add task'}
        </Button>
      </header>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>New task</CardTitle>
          </CardHeader>

          <CardContent>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <label className="block space-y-2">
                <span className="text-sm font-medium">Title</span>
                <Input name="title" required />
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-medium">Description</span>
                <textarea
                  className="min-h-24 w-full rounded-md border bg-background px-3 py-2 text-sm"
                  name="description"
                  required
                />
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-medium">Priority</span>
                <select
                  className="h-10 w-full rounded-md border bg-background px-3 text-sm"
                  name="priority"
                  defaultValue="Medium"
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-medium">Due date</span>
                <Input name="dueDate" type="date" required />
              </label>

              <Button type="submit">Save task</Button>
            </form>
          </CardContent>
        </Card>
      )}

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Tasks</h2>
         <div className="grid gap-3 sm:grid-cols-3">
  <Input
    placeholder="Search tasks"
    value={searchTerm}
    onChange={(event) => setSearchTerm(event.target.value)}
  />

  <select
    className="h-10 rounded-md border bg-background px-3 text-sm"
    value={statusFilter}
    onChange={(event) => setStatusFilter(event.target.value)}
  >
    <option>All</option>
    <option>To Do</option>
    <option>In Progress</option>
    <option>Completed</option>
  </select>

  <select
    className="h-10 rounded-md border bg-background px-3 text-sm"
    value={priorityFilter}
    onChange={(event) => setPriorityFilter(event.target.value)}
  >
    <option>All</option>
    <option>Low</option>
    <option>Medium</option>
    <option>High</option>
  </select>
</div>


        {filteredTasks.map.length === 0 ? (
          <p className="text-muted-foreground">No tasks yet. Add one to get started.</p>
        ) : (
          filteredTasks.map((task) => (
            <Card key={task.id}>
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <CardTitle>{task.title}</CardTitle>
                  <select
  className="rounded-md border bg-background px-3 py-2 text-sm"
  value={task.status}
  onChange={(event) =>
    updateTask(project.id, task.id, { status: event.target.value })
  }
>
  <option>To Do</option>
  <option>In Progress</option>
  <option>Completed</option>
</select>
                </div>
              </CardHeader>

              <CardContent className="space-y-2">
                <p>{task.description}</p>
                <p className="text-sm text-muted-foreground">
                  Priority: {task.priority} · Due: {task.dueDate}
                </p>
                <Button
  type="button"
  variant="outline"
  onClick={() => deleteTask(project.id, task.id)}
>
  Delete task
</Button>
<Button
  type="button"
  variant="outline"
  onClick={() => {
    const newTitle = window.prompt('Edit task title', task.title)

    if (!newTitle?.trim()) return

    updateTask(project.id, task.id, { title: newTitle.trim() })
  }}
>
  Edit task
</Button>

              </CardContent>
            </Card>
          ))
        )}
      </section>
    </main>
  )
}
export default function ProjectPage() {
  return (
    <Suspense fallback={<main className="p-8">Loading project...</main>}>
      <ProjectPageContent />
    </Suspense>
  )
}