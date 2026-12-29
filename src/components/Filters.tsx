import { startTransition } from "react";

// Estas variables y funciones tienen su descripción en App.tsx:
interface FiltersType {
  show: string;
  setShow: React.Dispatch<React.SetStateAction<string>>;
  sort: string;
  setSort: React.Dispatch<React.SetStateAction<string>>;
  order: string;
  setOrder: React.Dispatch<React.SetStateAction<string>>;
}

function Filters({
  show,
  setShow,
  sort,
  setSort,
  order,
  setOrder,
}: FiltersType) {
  // Funciones llamadas cuando el usuario modifica los filtros:
  const handleChangeShow = (e: React.ChangeEvent<HTMLSelectElement>) => {
    startTransition(() => setShow(e.target.value));
  };
  const handleChangeSort = (e: React.ChangeEvent<HTMLSelectElement>) => {
    startTransition(() => setSort(e.target.value));
  };
  const handleChangeOrder = (e: React.ChangeEvent<HTMLSelectElement>) => {
    startTransition(() => setOrder(e.target.value));
  };

  return (
    <div className="mb-2 flex flex-col items-start md:flex-row md:justify-center">
      <div className="me-2 mb-2 flex items-center md:mb-0">
        <label className="text-sm">Mostrar:</label>

        <select
          data-testid="select-show" // data-testid permitte recuperar el elemento más facílmente durante los tests.
          className="small"
          name="show"
          value={show}
          onChange={handleChangeShow}
        >
          <option value="all">todas las tareas</option>
          <option value="pending">las tareas pendientes</option>
          <option value="completed">las tareas completadas</option>
        </select>
      </div>

      <div className="flex items-center">
        <label className="me-2 text-sm">Ordenar por:</label>

        <select
          data-testid="select-sort"
          className="small"
          name="sort"
          value={sort}
          onChange={handleChangeSort}
        >
          <option value="title">título</option>
          <option value="priority">prioridad</option>
          <option value="date">fecha</option>
        </select>

        <select
          data-testid="select-order"
          className="small"
          name="order"
          value={order}
          onChange={handleChangeOrder}
        >
          <option value="ascending">ascendiente</option>
          <option value="descending">descendiente</option>
        </select>
      </div>
    </div>
  );
}

export default Filters;
