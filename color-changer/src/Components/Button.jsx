import React from "react";

const Button = ({ color, setBgcolor }) => {
  function change() {
    setBgcolor(color);
  }

  return (
    <button
      onClick={change}
      className="rounded-2xl px-4 py-2 font-semibold"
      style={{ backgroundColor: color }}
    >
      {color}
    </button>
  );
};

export default Button;
