import type { SetStateAction } from "react";

interface FiltersType {
  show: string;
  setShow: React.Dispatch<SetStateAction<string>>;
  sort: string;
  setSort: React.Dispatch<SetStateAction<string>>;
  order: string;
  setOrder: React.Dispatch<SetStateAction<string>>;
}

function Filters({
  show,
  setShow,
  sort,
  setSort,
  order,
  setOrder,
}: FiltersType) {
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
    <div className="mb-2 flex flex-col items-start md:flex-row md:justify-center">
      <div className="me-2 mb-2 flex items-center md:mb-0">
        <p className="text-sm">Mostrar:</p>

        <select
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
        <p className="me-2 text-sm">Ordenar por:</p>

        <select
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
          className="small"
          name="order"
          value={order}
          onChange={handleChangeOrder}
        >
          <option value="oldest">ascendiente</option>
          <option value="newest">descendiente</option>
        </select>
      </div>
    </div>
  );
}

export default Filters;
