import { useState, useEffect } from "react";
import { CiWarning } from "react-icons/ci";

interface Error {
  error: string;
  setError: React.Dispatch<React.SetStateAction<string | null>>;
}

const FadeOut = styled.p`
  animation: fadeOut 4s ease-in-out;
  @keyframes fadeOut {
    0% {
      opacity: 1;
    }
    20% {
      opacity: 1;
    }
    100% {
      opacity: 0;
    }
  }
`;

const Error = ({ error, setError }: Error) => {
  const [showElement, setShowElement] = useState(true);

  useEffect(() => {
    setTimeout(function () {
      setShowElement(false);
      setError("");
    }, 3000);
  });

  return (
    <div className="flex items-center text-center text-red-700 font-bold my-4">
      <CiWarning className="text-4xl font-bold" /> {error}
    </div>
  );
};

export default Error;
