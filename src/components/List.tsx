import styled from "styled-components";
import Task from "./Task.tsx";
import type { TaskType } from "../types.ts";
import type { SetStateAction } from "react";
import type React from "react";

interface ListType {
  tasks: TaskType[];
  setActiveTaskId: React.Dispatch<React.SetStateAction<string>>;
  setDisplayForm: React.Dispatch<React.SetStateAction<boolean>>;
  onToggleCompleteTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  scrollToForm: () => void;
  show: string;
  setShow: React.Dispatch<SetStateAction<string>>;
  sort: string;
  setSort: React.Dispatch<SetStateAction<string>>;
  order: string;
  setOrder: React.Dispatch<SetStateAction<string>>;
}

/**TODO: move style to index.css.*/
const StyledSelect = styled.select`
  border: 1px solid #b3b3b3;
  border-radius: 4px;
  font-family: inherit;
  font-size: 1rem;
  width: clamp(100px, 200px, 300px);
  margin: 0 5px;

  &:focus {
    outline: none;
    border-color: #007bff;
  }
`;

const List = ({
  tasks,
  setActiveTaskId,
  setDisplayForm,
  onToggleCompleteTask,
  onDeleteTask,
  scrollToForm,
  show,
  setShow,
  sort,
  setSort,
  order,
  setOrder,
}: ListType) => {
  const handleChangeShow = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setShow(e.target.value);
  };
  const handleChangeSort = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSort(e.target.value);
  };
  const handleChangeOrder = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setOrder(e.target.value);
  };

  return (
    <div className="flex flex-col">
      <div className="my-2 flex items-center">
        <p className="me-2">Mostrar:</p>
        {/**TODO: move style to index.css.*/}
        <StyledSelect name="priority" value={show} onChange={handleChangeShow}>
          <option value="all">todas las tareas</option>
          <option value="pending">las tareas pendientes</option>
          <option value="high">las tareas completadas</option>
        </StyledSelect>
      </div>

      <div className="my-2 flex items-center">
        <p className="me-2">Ordenar por:</p>

        {/**TODO: move style to index.css.*/}
        <StyledSelect name="priority" value={sort} onChange={handleChangeSort}>
          <option value="priority">prioridad</option>
          <option value="date">fecha</option>
        </StyledSelect>

        <StyledSelect name="order" value={order} onChange={handleChangeOrder}>
          <option value="order">ascendiente</option>
          <option value="date">descendiente</option>
        </StyledSelect>
      </div>

      {tasks.map((task: TaskType) => (
        <Task
          key={task.id}
          task={task}
          setActiveTaskId={setActiveTaskId}
          setDisplayForm={setDisplayForm}
          onToggleComplete={onToggleCompleteTask}
          onDelete={onDeleteTask}
          scrollToForm={scrollToForm}
        />
      ))}
    </div>
  );
};

export default List;
