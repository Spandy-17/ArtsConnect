// src/pages/JoinAsLearner.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const JoinAsLearner = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
      <h1 className="text-3xl font-bold mb-8">Join as a Learner</h1>
      <div className="flex gap-6">
        <Link to="/learner-login">
          <button className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded">
            Login
          </button>
        </Link>
        <Link to="/learner-register">
          <button className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded">
            Register
          </button>
        </Link>
      </div>
    </div>
  );
};

export default JoinAsLearner;
