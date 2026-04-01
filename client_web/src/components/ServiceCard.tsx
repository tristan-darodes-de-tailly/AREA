import React from 'react';
import '../stylesheet/components/ServiceCard.css';

interface ServiceCardProps {
  title: string;
  description: string;
  imageUrl: string;
  backgroundColor: string;
  onClick: () => void;
  onDelete?: () => void;
  isConnected?: boolean;
  onConnectToggle?: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  imageUrl,
  backgroundColor,
  onClick,
  onDelete,
  isConnected,
  onConnectToggle,
}) => {
  return (
    <div
      className="service-card"
      style={{ backgroundColor }}
      onClick={onClick}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter') onClick();
      }}
    >
      {imageUrl && (
        <img src={imageUrl} alt={`${title} service`} className="service-image" />
      )}
      <div className="service-info">
        <h3>{title}</h3>
        <p>{description}</p>
        {onDelete && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
            className="delete-button"
          >
            Delete
          </button>
        )}
        {onConnectToggle && (
          <button
            className={`toggle-button ${isConnected ? 'connected' : 'disconnected'}`}
            onClick={(e) => {
              e.stopPropagation();
              onConnectToggle();
            }}
          >
            {isConnected ? 'Disconnect' : 'Connect'}
          </button>
        )}
      </div>
    </div>
  );
};

export default ServiceCard;
