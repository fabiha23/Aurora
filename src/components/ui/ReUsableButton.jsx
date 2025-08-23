"use client";
import React from "react";
import { FiArrowRight } from "react-icons/fi";

const ReUsableButton = ({
  children,
  onClick,
  withIcon,
  variant = "primary",
}) => {
  return (
    <button
      onClick={onClick}
      className={`flex items-center font-semibold gap-2 px-5 py-1 rounded-full transition-all duration-200 border-2
        ${
          variant === "primary"
            ? " text-foreground border-primary hover:bg-primary hover:text-secondary-foreground"
            : ""
        }
        ${
          variant === "secondary"
            ? " text-forground border-secondary hover:bg-secondary hover:text-secondary-foreground"
            : ""
        }
      `}
    >
      {children}
      {withIcon && <FiArrowRight className="text-sm" />}
    </button>
  );
};

export default ReUsableButton;
