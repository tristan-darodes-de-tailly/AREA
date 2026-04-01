import React from 'react';
import '../stylesheet/components/Button.css';

interface ButtonProps {
  label: string;
  onClick: (e: React.MouseEvent<HTMLButtonElement> | React.FormEvent<HTMLFormElement>) => void;
  type?: "button" | "submit" | "reset";
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ label, onClick, type = 'button', className = '' }) => {
  return (
    <button className={`generic-button ${className}`} onClick={onClick} type={type}>
      {label}
    </button>
  );
};

export default Button;
