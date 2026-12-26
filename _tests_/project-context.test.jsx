import { afterEach, describe, expect, it } from 'vitest'
import {
  cleanup,
  fireEvent,
  render,
  screen,
} from '@testing-library/react'
//import { describe, expect, it } from 'vitest'
//import { fireEvent, render, screen } from '@testing-library/react'
import {
  ProjectsProvider,
  useProjects,
} from '../app/project-context.jsx'
afterEach(() => {
  cleanup()
})

function ProjectList() {
  const { projects, addProject, deleteProject } = useProjects()

  return (
    <div>
      <button onClick={() => addProject('Test project')}>
        Add test project
      </button>

      <ul>
        {projects.map((project) => (
          <li key={project.id}>
            <span>{project.name}</span>
            <button onClick={() => deleteProject(project.id)}>
              Delete {project.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

describe('ProjectsProvider', () => {
  it('adds a project and displays it', () => {
    render(
      <ProjectsProvider>
        <ProjectList />
      </ProjectsProvider>
    )

    fireEvent.click(screen.getByRole('button', { name: 'Add test project' }))

    expect(screen.getByText('Test project')).toBeDefined()
  })

  it('deletes a project when its delete button is clicked', () => {
    render(
      <ProjectsProvider>
        <ProjectList />
      </ProjectsProvider>
    )

    fireEvent.click(
      screen.getByRole('button', { name: 'Delete Website Redesign' })
    )

    expect(screen.getAllByRole('listitem')).toHaveLength(2)
  })
})