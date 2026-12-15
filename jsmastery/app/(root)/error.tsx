"use client";

const Error = ({ error, reset }: { error: Error; reset: () => void }) => {
  return (
    <div>
      <h2>Something went wrong !</h2>
      <button className="bg-pink-300 text-amber-950 border-2 rounded cursor-pointer">
        Try Again
      </button>
    </div>
  );
};

export default Error;
