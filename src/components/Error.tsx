import { useEffect, startTransition } from "react";
import { CiWarning } from "react-icons/ci";

interface Error {
  error: string;
  setError: (error: string) => void;
}

const Error = ({ error, setError }: Error) => {
  useEffect(() => {
    const timer = setTimeout(function () {
      startTransition(() => {
        setError("");
      });
    }, 5000);

    return () => clearTimeout(timer);
  }, [error, setError]);

  return (
    <div className="flex items-center text-center text-red-700 font-bold my-4">
      <CiWarning className="text-4xl font-bold" /> {error}
    </div>
  );
};

export default Error;
