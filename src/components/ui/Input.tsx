import React from 'react';
import { InputProps } from '../../types';

const Input: React.FC<InputProps> = ({ 
  type = "text", 
  name, 
  placeholder, 
  value, 
  onChange, 
  required = false 
}) => (
  <div>
    <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
      {placeholder}
    </label>
    <input
      type={type}
      id={name}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      className="block w-full px-4 py-2.5 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors duration-200"
    />
  </div>
);

export default Input;