import{v4 as uuidv4} from 'uuid'
export type ProjectStatus = "Pending" | "Active" | "Finished"  // | means or
export type UserRole = "Architect" | "Engineer" | "Developer"


export interface IProject {
    //To satrify IProject
    acronym: string
    name: string
    description: string
    userRole: UserRole
    projectStatus: ProjectStatus
    finishDate: Date
    cost: number 
    color?: string
    todoList?: ITodo[]  

} //here we describe object datatyoes

export type TodoStatus = "to-do" | "in-progress" | "done"

export interface ITodo {
    name: string
    type: string
    date: Date
    status: TodoStatus
}

export class Project implements IProject{ //implements means that class Project has to have (mandatory) prpoerties defined in the interface
    acronym: string
    name: string
    description: string
    userRole: "Architect" | "Engineer" | "Developer"
    projectStatus: "Pending" | "Active" | "Finished" // | means or
    finishDate: Date //here is an object template
 

    //Class internals
    cost: number=0
    progress: number= 0
    id:string
    color: string = ""
    todoList: ITodo[] = []

    //Random colors
    private static colors = [
    "#3730A3",  
    "#065F46",  
    "#92400E",  
    "#1E3A5F",  
    "#4C1D95", 
    "#7F1D1D",  
    "#134E4A",  
    "#713F12",  
    "#1E1B4B",  
    "#4A1942"   
]
private static getRandomColor(): string {
    const index = Math.floor(Math.random() * Project.colors.length)
    return Project.colors[index]
}

    constructor(data: IProject) {
        this.acronym = data.name
        .split(" ")           // splits the name into words ["Residential", "Building"]
        .map(word => word[0]) // takes the first letter of each word ["R", "B"]
        .join("")             // joins them into a single string "RB"
        .toUpperCase()        // converts to uppercase "RB"
        .slice(0,2)

        
        this.name = data.name
        this.description = data.description
        this.userRole = data.userRole
        this.projectStatus = data.projectStatus
        this.finishDate = data.finishDate
        this.cost = data.cost 
        this.id = uuidv4 ()
        this.color = data.color || Project.getRandomColor()
    }

}
