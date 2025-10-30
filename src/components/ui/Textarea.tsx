import React from 'react';
import { TextareaProps } from '../../types';

const Textarea: React.FC<TextareaProps> = ({ 
  name, 
  placeholder, 
  value, 
  onChange, 
  rows = 4 
}) => (
  <div>
    <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
      {placeholder}
    </label>
    <textarea
      id={name}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      rows={rows}
      className="block w-full px-4 py-2.5 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-colors duration-200 resize-vertical"
    />
  </div>
);

export default Textarea;