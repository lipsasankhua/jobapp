import React from 'react';
import { useNavigate } from 'react-router-dom';

const Login: React.FC = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    console.log('Login button clicked!');
    navigate("/candidate-dashboard");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-4">Login Test</h2>
        <button 
          onClick={handleLogin}
          className="bg-blue-500 text-white px-6 py-3 rounded-lg"
        >
          Test Login Button
        </button>
      </div>
    </div>
  );
};

export default Login;