import React from 'react';
import '../stylesheet/components/NotificationBanner.css';

interface NotificationBannerProps {
  message: string;
  type: string;
  key: number;
}

const NotificationBanner: React.FC<NotificationBannerProps> = ({ message, type }) => {
  return (
    <div className={`notification-banner ${type}`}>
      {message}
    </div>
  );
};

export default NotificationBanner;
