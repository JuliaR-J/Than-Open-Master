import * as React from "react"
import { Project } from "../class/Project"

interface Props {
    project: Project
}

export function ProjectCard({ project }: Props) {
    return (
        <div className="project-card">
            <div className="card-header">
                <div
                    style={{
                        backgroundColor: project.color,
                        width: 48,
                        height: 48,
                        display: "flex",
                        fontSize: 18,
                        fontWeight: "bold",
                        justifyContent: "center",
                        alignItems: "center",
                        borderRadius: 8,
                        flexShrink: 0,
                        lineHeight: 1
                    }}
                >
                    {project.acronym}
                </div>
                <div>
                    <h5>{project.name}</h5>
                    <p style={{ fontSize: 12 }}>{project.description}</p>
                </div>
            </div>
            <div className="card-content">
                <div className="card-properties">
                    <p style={{ color: "#969696" }}>Status</p>
                    <p>{project.projectStatus}</p>
                </div>
                <div className="card-properties">
                    <p style={{ color: "#969696" }}>Role</p>
                    <p>{project.userRole}</p>
                </div>
                <div className="card-properties">
                    <p style={{ color: "#969696" }}>Cost</p>
                    <p>$ {project.cost.toLocaleString("en-US")}</p>
                </div>
                <div className="card-properties">
                    <p style={{ color: "#969696" }}>Estimated progress</p>
                    <p>{project.progress * 100}%</p>
                </div>
            </div>
        </div>
    )
}
