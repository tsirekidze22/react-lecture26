import React from "react";

type ButtonProps = {
  label: string;
  backgroundColor?: "red" | "green" | "blue";
  textColor?: string;
  fontSize?: string | number;
  children?: React.ReactNode;
};

const Button = ({
  label,
  backgroundColor,
  textColor,
  fontSize = "16px",
}: ButtonProps) => {
  return (
    <button>
      {label}
      <div className="flex items-center mt-3 some-section p-4">buttontext</div>
    </button>
  );
};

export default Button;
