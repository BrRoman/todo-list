// Este componente se pinta cuando la URL no corresponde a ninguna Ruta:
function NotFound() {
  return (
    <div data-testid="not-found">
      <h1 className="text-center text-4xl">404 Not Found</h1>
      <h2>Esta página no existe</h2>
    </div>
  );
}

export default NotFound;
