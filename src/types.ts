export type TaskStatus = 'todo' | 'in-progress' | 'review' | 'done'
export const PRIORITY = ["Low", "Medium", "High"] as const
export type TaskPriority = (typeof PRIORITY)[number]
export type SortBy = "none" | "dueDate" | "priority"
export interface Task {
  id: string
  title: string
  description: string
  dueDate: string
  priority?: TaskPriority
  status: TaskStatus
  boardId: string
}
export interface Column{
  id: TaskStatus
  title: string
}
export interface Board{
  id: string
  title: string
}
export interface User{
  id:string,
  name:string,
  email:string
}
export const STATUS_ORDER: TaskStatus[] = ["todo", "in-progress", "review", "done"]