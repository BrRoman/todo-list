import { useState, useEffect } from "react";
import styled from "styled-components";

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
    <>
      {showElement && (
        <FadeOut className="bg-red-500 p-2 text-center text-white rounded-md mb-2">
          {error}
        </FadeOut>
      )}
    </>
  );
};

export default Error;
