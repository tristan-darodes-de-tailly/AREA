import React from 'react';

interface OAuthButtonProps {
  text: string;
  onClick: () => void;
  className?: string;
}

const OAuthButton: React.FC<OAuthButtonProps> = ({ text, onClick, className }) => (
  <button className={`btn ${className}`} onClick={onClick}>
    {text}
  </button>
);

export default OAuthButton;
