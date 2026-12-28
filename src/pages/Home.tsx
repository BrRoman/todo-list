import { useOutletContext } from "react-router-dom";
import type { OutletContextType } from "./Layout";
import { ViewTransition } from "react";

import Form from "../components/Form";
import Error from "../components/Error";
import Filters from "../components/Filters";
import List from "../components/List";

import type { TaskType } from "../types";

const Home = () => {
  const {
    tasks,
    setTasks,
    visibleTasks,
    displayForm,
    setDisplayForm,
    activeTaskId,
    setActiveTaskId,
    inputRef,
    error,
    setError,
    show,
    setShow,
    sort,
    setSort,
    order,
    setOrder,
    onToggleCompleteTask,
    onDeleteTask,
    handleFocusInput,
  } = useOutletContext<OutletContextType>();

  return (
    <div className="w-full md:w-3/4">
      {displayForm && (
        <ViewTransition enter="form-fade" exit="form-fade" update="form-resize">
          <div className="my-4 flex w-full flex-col items-center rounded-md pb-4">
            <Form
              key={activeTaskId}
              inputRef={inputRef}
              displayForm={displayForm}
              setDisplayForm={setDisplayForm}
              tasks={tasks}
              setTasks={setTasks}
              activeTask={
                tasks.find((t: TaskType) => t.id === activeTaskId) ?? null
              }
              setActiveTask={setActiveTaskId}
              error={error}
              setError={setError}
            />

            <ViewTransition exit="error-fade">
              {error && <Error error={error} setError={setError} />}
            </ViewTransition>
          </div>
        </ViewTransition>
      )}

      <ViewTransition update="list-slide">
        <Filters
          show={show}
          setShow={setShow}
          sort={sort}
          setSort={setSort}
          order={order}
          setOrder={setOrder}
        />
      </ViewTransition>

      <ViewTransition update="list-slide">
        {visibleTasks.length > 0 ? (
          <List
            tasks={visibleTasks}
            setActiveTaskId={setActiveTaskId}
            setDisplayForm={setDisplayForm}
            onToggleCompleteTask={onToggleCompleteTask}
            onDeleteTask={onDeleteTask}
            scrollToForm={handleFocusInput}
          />
        ) : (
          <h1 className="m-8 rounded-md border p-8 text-center text-2xl text-green-900 dark:text-gray-300">
            No se encontraron tareas
            <br />
            correspondientes a los criterios indicados.
          </h1>
        )}
      </ViewTransition>
    </div>
  );
};

export default Home;
