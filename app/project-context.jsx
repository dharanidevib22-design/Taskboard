'use client'

import { createContext, useContext, useState } from 'react'

const ProjectsContext = createContext(null)

const startingProjects = [
  { id: 'project-1', name: 'Website Redesign', total: 0, completed: 0, tasks: [] },
  { id: 'project-2', name: 'Mobile App', total: 0, completed: 0, tasks: [] },
  { id: 'project-3', name: 'Marketing Plan', total: 0, completed: 0, tasks: [] },
]

export function ProjectsProvider({ children }) {
  const [projects, setProjects] = useState(startingProjects)

  function addProject(name) {
    setProjects((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        name,
        total: 0,
        completed: 0,
        tasks: []
      },
    ])
  }

  function updateProject(id, name) {
    setProjects((current) =>
      current.map((project) =>
        project.id === id ? { ...project, name } : project
      )
    )
  }

  function deleteProject(id) {
    setProjects((current) =>
      current.filter((project) => project.id !== id)
    )
  }

  function addTask(projectId, taskData) {
  setProjects((current) =>
    current.map((project) =>
      project.id === projectId
        ? {
            ...project,
            tasks: [
              ...project.tasks,
              {
                id: crypto.randomUUID(),
                status: 'To Do',
                ...taskData,
              },
            ],
            total: project.total + 1,
          }
        : project
    )
  )
}

function updateTask(projectId, taskId, updates) {
  setProjects((current) =>
    current.map((project) => {
      if (project.id !== projectId) return project

      const oldTask = project.tasks.find((task) => task.id === taskId)
      if (!oldTask) return project

      const updatedTask = { ...oldTask, ...updates }
      const completedChange =
        Number(updatedTask.status === 'Completed') -
        Number(oldTask.status === 'Completed')

      return {
        ...project,
        tasks: project.tasks.map((task) =>
          task.id === taskId ? updatedTask : task
        ),
        completed: project.completed + completedChange,
      }
    })
  )
}

function deleteTask(projectId, taskId) {
  setProjects((current) =>
    current.map((project) => {
      if (project.id !== projectId) return project

      const taskToDelete = project.tasks.find((task) => task.id === taskId)
      if (!taskToDelete) return project

      return {
        ...project,
        tasks: project.tasks.filter((task) => task.id !== taskId),
        total: project.total - 1,
        completed:
          project.completed - Number(taskToDelete.status === 'Completed'),
      }
    })
  )
}

  return (
    <ProjectsContext.Provider
      //value={{ projects, addProject, updateProject, deleteProject, addTask }}
   
        value={{
      projects,
      addProject,
      updateProject,
      deleteProject,
      addTask,
      updateTask,
      deleteTask,
    }}
     >
      {children}
    </ProjectsContext.Provider>
  )
}

export function useProjects() {
  const context = useContext(ProjectsContext)

  if (!context) {
    throw new Error('useProjects must be used inside ProjectsProvider')
  }

  return context
}