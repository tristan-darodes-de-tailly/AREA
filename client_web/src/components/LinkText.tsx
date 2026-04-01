import React from 'react';

interface LinkTextProps {
  text: string;
  onClick: () => void;
  color?: string;
}

const LinkText: React.FC<LinkTextProps> = ({ text, onClick, color = '#1A73E8' }) => (
  <span className="signup-link" onClick={onClick} style={{ color, cursor: 'pointer' }}>
    {text}
  </span>
);

export default LinkText;
