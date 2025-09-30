import React from "react";

export default function Loader() {
  return (
    <div className="absolute inset-0 flex items-center z-[99999999999] justify-center bg-slate-200/20 backdrop-blur-sm">
      <div className="loader"></div>
    </div>
  );
}
