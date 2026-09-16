import * as React from "react"
import { IProject, Project, ProjectStatus, UserRole } from "../class/Project"
import { ProjectsManager } from "../class/ProjectsManager"
import { ProjectCard } from "./ProjectCard"

export function ProjectsPage() {

    const [projectsManager] = React.useState(new ProjectsManager())
    const [projects, setProjects] = React.useState<Project[]>(projectsManager.list)

    projectsManager.OnProjectCreated = () => { setProjects([...projectsManager.list]) }
    projectsManager.OnProjectDeleted = () => { setProjects([...projectsManager.list]) }

    React.useEffect(() => {
        console.log("Projects state updated", projects)
    }, [projects])

    const onNewProjectClick = () => {
        const modal = document.getElementById("new-project-modal")
        if (!(modal && modal instanceof HTMLDialogElement)) { return }
        modal.showModal()
    }

    const onCancelClick = () => {
        const modal = document.getElementById("new-project-modal")
        if (!(modal && modal instanceof HTMLDialogElement)) { return }
        modal.close()
    }

    const onErrorCloseClick = () => {
        const modal = document.getElementById("error-modal")
        if (!(modal && modal instanceof HTMLDialogElement)) { return }
        modal.close()
    }

    const onFormSubmit = (e: React.FormEvent) => {
        e.preventDefault()

        const projectForm = document.getElementById("new-project-form")
        if (!(projectForm && projectForm instanceof HTMLFormElement)) { return }

        const formData = new FormData(projectForm)

        const defaultDate = new Date()
        defaultDate.setFullYear(defaultDate.getFullYear() + 1)

        const projectData: IProject = {
            acronym: formData.get("acronym") as string,
            name: formData.get("name") as string,
            description: formData.get("description") as string,
            userRole: formData.get("userRole") as UserRole,
            projectStatus: formData.get("projectStatus") as ProjectStatus,
            finishDate: formData.get("finishDate")
                ? new Date(formData.get("finishDate") as string)
                : defaultDate,
            cost: Number(formData.get("cost"))
        }

        try {
            projectsManager.newProject(projectData)
            projectForm.reset()
            onCancelClick()
        } catch (error) {
            const errorMessage = document.getElementById("error-message")
            if (errorMessage && error instanceof Error) {
                errorMessage.textContent = error.message
            }
            const errorModal = document.getElementById("error-modal")
            if (errorModal && errorModal instanceof HTMLDialogElement) {
                errorModal.showModal()
            }
        }
    }

    const onExportProject = () => {
        projectsManager.exportToJSON()
    }

    const onImportProject = () => {
        projectsManager.importFromJSON()
    }

    return (
        <div id="project-page">
            <dialog id="new-project-modal">
                <form id="new-project-form" onSubmit={(e) => onFormSubmit(e)}>
                    <h2>New Project</h2>
                    <div className="input-list">
                        <div className="form-field-container">
                            <label>
                                <span className="material-symbols-rounded">corporate_fare</span>Name
                            </label>
                            <input
                                name="name"
                                type="text"
                                placeholder="What is name of your project?"
                            />
                            <small className="tip">TIP: Give it a short name.</small>
                        </div>
                        <div className="form-field-container">
                            <label>
                                <span className="material-symbols-rounded">short_text</span>
                                Description
                            </label>
                            <textarea
                                name="description"
                                cols={30}
                                rows={5}
                                placeholder="Describe your project."
                                defaultValue={""}
                            />
                        </div>
                        <div className="form-field-container">
                            <label>
                                <span className="material-symbols-rounded">account_circle</span>Role
                            </label>
                            <select name="userRole">
                                <option value="Architect">Architect</option>
                                <option value="Engineer">Engineer</option>
                                <option value="Developer">Developer</option>
                            </select>
                        </div>
                        <div className="form-field-container">
                            <label>
                                <span className="material-symbols-rounded">attach_money</span>Cost
                            </label>
                            <input
                                type="text"
                                name="cost"
                                placeholder="e.g. 250000"
                                inputMode="numeric"
                                pattern="[0-9]*"
                            />
                        </div>
                        <div className="form-field-container">
                            <label>Status</label>
                            <select name="projectStatus">
                                <option>Active</option>
                                <option>Pending</option>
                                <option>Finished</option>
                            </select>
                        </div>
                        <div className="form-field-container">
                            <label>
                                <span className="material-symbols-rounded">calendar_month</span>Date
                            </label>
                            <input name="finishDate" type="date" />
                        </div>
                    </div>
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-around",
                            paddingBottom: 20
                        }}
                    >
                        <button
                            id="cancel-btn"
                            type="button"
                            onClick={onCancelClick}
                            style={{ backgroundColor: "transparent" }}
                        >
                            Cancel
                        </button>
                        <button type="submit" style={{ backgroundColor: "green" }}>
                            Accept
                        </button>
                    </div>
                </form>
            </dialog>

            <dialog id="error-modal">
                <div>
                    <div style={{ textAlign: "center", padding: "1rem" }}>
                        <div>
                            <span className="material-symbols-rounded">error</span>
                        </div>
                    </div>
                    <h2>Error</h2>
                    <p id="error-message">A project with this name already exists.</p>
                    <button id="error-close-btn" type="button" onClick={onErrorCloseClick}>
                        Cancel
                    </button>
                </div>
            </dialog>

            <header>
                <h2>Projects</h2>
                <div>
                    <span
                        id="import-projects-btn"
                        className="material-symbols-rounded"
                        onClick={onImportProject}
                    >
                        upload
                    </span>
                    <span
                        id="export-projects-btn"
                        className="material-symbols-rounded"
                        onClick={onExportProject}
                    >
                        download
                    </span>
                    <button id="new-project-btn" onClick={onNewProjectClick}>
                        <span className="material-symbols-rounded">add_home_work</span>New
                        Project
                    </button>
                </div>
            </header>

            <div id="projects-list">
                {projects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        </div>
    )
}
