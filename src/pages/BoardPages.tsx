import TaskCard from "../components/TaskCard";
import type { Task } from "../types";
import type { TaskStatus } from "../types";
import { useEffect, useState } from "react";
import TaskForm from "../components/TaskForm";
import type { TaskFormValues } from "../schemas/taskSchema";
import type { Column } from "../types";
import Columnpcomponent from "../components/Column";
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import type { DragEndEvent } from "@dnd-kit/core";
import { AnimatePresence, motion, stagger, type Variants } from "motion/react";
import ConfirmModal from "../ConfirmModal";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { TaskPriority, SortBy } from "../types";
import { useTasksFilters } from "../hooks/useTasksFilters";
import { useKeyPress } from "../hooks/useKeyPress";

import { useParams,Link, Outlet } from "react-router";
import { useBoards } from "../hooks/useBoards";

import { PRIORITY, STATUS_ORDER } from "../types"
import { useTasks } from "../hooks/useTasks";
import { useTaskMutation } from "../hooks/useTaskMutation";
import { getErrorText } from "../utils/getErrorText";

const appVariant: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: stagger(0.15) } },
};
const COLUMNS: Column[] = [
  { id: "todo", title: "To Do" },
  { id: "in-progress", title: "In Progress" },
  { id: "review", title: "Review" },
  { id: "done", title: "Done" },
];


function BoardPages() {

  const {boardId} = useParams()
  const {data: boards = [],isPending, isError,error} = useBoards()
  const {data: tasks = [], isError: isTaskError, error: taskError } = useTasks(boardId ?? "")
  const {addTask,deleteTask, updateTask,setAllStatus,clearCompleted} = useTaskMutation()
  
  
  const board = boards.find((b)=> b.id === boardId)
  


  const [taskToDelete, setTaskToDelete] = useState<Task | undefined>(undefined);

  const {
    priorityFilter,
    setPriorityFilter,
    sortBy,
    setSortBy,
    search,
    setSearch,
    sortTask,
  } = useTasksFilters(tasks);
  const [hideDone, setHideDone] = useLocalStorage("hideDone", false);
  function openModalDelete(id: string) {
    setTaskToDelete(tasks.find((task) => task.id === id));
  }
  function confirmModal(id: string) {
    deleteTask(id);
    setTaskToDelete(undefined);
  }
  function cancelModal() {
    setTaskToDelete(undefined);
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over) return;

    const taskId = active.id as string;
    const newStatus = over.id as TaskStatus;

    updateTask(taskId,{status: newStatus})
  }
  const sensor = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
  );
function moveStatus(id:string, direction: 1| -1){
  const task = tasks.find((t)=> t.id === id)
  if(!task) return
  const index = STATUS_ORDER.indexOf(task.status)
  const newStatus = STATUS_ORDER[index + direction]
  if(!newStatus) return 
  updateTask(id,{status:newStatus})
}


  function handleCreateTask(values: TaskFormValues) {
    if(boardId){
    addTask(values,boardId)
  }
  }


  const doneCount = tasks.filter((task) => task.status === "done").length;
  const unDoneCount = tasks.filter((task) => task.status !== "done").length;

  useEffect(() => {
    document.title = `Невыполнено ${unDoneCount}`;
  }, [unDoneCount]);

  useKeyPress("Escape", cancelModal);

  const visibleColumns = hideDone ? COLUMNS.filter((column)=> column.id !== "done"): COLUMNS
if(isPending) return <p>Загрузка...</p>
if(isError) return <p>Не удалось загрузить доски: {getErrorText(error)}</p>
if(!board){
  return(
    <p>Доска не найдена. <Link to="/">Вернуться к доскам</Link> </p>
  )
}

if(isTaskError) {

                return <p>не удалось загрузить задачу: {getErrorText(taskError)}</p>
              }
  
  return (
    <>
      <h2>{board.title}</h2>
      <Outlet/>
            <TaskForm onAddTask={handleCreateTask} />
      <input value={search} onChange={(e) => setSearch(e.target.value)}></input>
      <select
        value={priorityFilter}
        onChange={(e) =>
          setPriorityFilter(e.target.value as TaskPriority | "all")
        }
      >
        <option value="all">All</option>
                {PRIORITY.map((p)=>(
                <option key={p} value={p}>{p}</option>
               ))}
      </select>
      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value as SortBy)}
      >
        <option value="none">ничего</option>
        <option value="dueDate">Время</option>
        <option value="priority">Приоритет</option>
      </select>
      <label>
        <input type="checkbox" checked={hideDone} onChange={()=> setHideDone(prev => !prev)} />
        Скрыть выполненные
      </label>
              <DndContext sensors={sensor} onDragEnd={handleDragEnd}>
        <motion.div
          className="Board_list"
          variants={appVariant}
          animate="visible"
          initial="hidden"
        >
          <div>
            Выполнено {doneCount} из {tasks.length}
          </div>
          {visibleColumns.map((column) => (
            <Columnpcomponent key={column.id} column={column}>
              <AnimatePresence initial={false}>
                {sortTask
                  .filter((task) => task.status === column.id)
                  .map((task) => (
                    <TaskCard
                      key={task.id}
                      tasks={task}
                      onDelete={openModalDelete}
                      handleMoveStatus={moveStatus}
                    />
                  ))}
              </AnimatePresence>
            </Columnpcomponent>
          ))}
        </motion.div>
      </DndContext>
      <button onClick={() => setAllStatus(tasks,"done")}>
        Отметить все как выполненные
      </button>
      <button onClick={() => setAllStatus(tasks,"todo")}>
        Снять все отметки
      </button>
      <button onClick={()=> clearCompleted(tasks)}>Очистить выполненные</button>
      

      <AnimatePresence>
        {taskToDelete && (
          <ConfirmModal
            key={taskToDelete.id}
            task={taskToDelete}
            onDelete={confirmModal}
            onCancel={cancelModal}
          />
        )}
      </AnimatePresence>
    
    </>
  );
}

export default BoardPages;
