import React from "react";

export default function ErrorMessage({ message }) {
    return (
      <div className="text-red-500 text-center p-4">
         <p>{message}</p>
      </div>
    );
}