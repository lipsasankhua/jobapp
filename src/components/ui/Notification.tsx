import React from 'react';
import { NotificationProps } from '../../types';

const Notification: React.FC<NotificationProps> = ({ message, type = "success" }) => {
  if (!message) return null;
  
  const styles = {
    success: "bg-green-50 border border-green-200 text-green-800",
    error: "bg-red-50 border border-red-200 text-red-800",
  };
  
  return (
    <div className={`p-4 rounded-lg ${styles[type]} transition-all duration-300`} role="alert">
      <div className="flex items-center">
        <span className="font-medium">{message}</span>
      </div>
    </div>
  );
};

export default Notification;