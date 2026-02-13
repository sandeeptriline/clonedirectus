import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { projectInfo, loginCredentials } from '../../data/mock';

const LoginPage = ({ onLogin }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('password');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate login - trim whitespace and compare
    setTimeout(() => {
      const trimmedEmail = email.trim().toLowerCase();
      const trimmedPassword = password.trim();
      
      if (trimmedEmail === loginCredentials.email.toLowerCase() && trimmedPassword === loginCredentials.password) {
        if (onLogin) {
          onLogin();
        }
        navigate('/content/welcome');
      } else {
        setError('Invalid credentials. Use: admin@example.com / password');
      }
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Login Form */}
      <div className="w-[45%] flex flex-col justify-center px-16">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-16">
          <div className="w-12 h-12 bg-gradient-to-br from-[#6644FF] to-[#8B5CF6] rounded-xl flex items-center justify-center shadow-lg">
            <svg
              className="w-7 h-7 text-white"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M18.5 3.5c-1.5-1-3.5-.5-4.5 1-.5.75-.5 2 0 3 .5 1 1.5 1.5 2.5 1.5s2-.5 2.5-1.5c.5-1 .5-2 0-3-.25-.4-.5-.7-.75-.9l.25-.1z" />
              <path d="M5.5 3.5c1.5-1 3.5-.5 4.5 1 .5.75.5 2 0 3-.5 1-1.5 1.5-2.5 1.5s-2-.5-2.5-1.5c-.5-1-.5-2 0-3 .25-.4.5-.7.75-.9l-.25-.1z" />
              <ellipse cx="12" cy="14" rx="7" ry="6" />
              <circle cx="10" cy="13" r="1" fill="#6644FF" />
              <circle cx="14" cy="13" r="1" fill="#6644FF" />
              <ellipse cx="12" cy="15.5" rx="1.5" ry="1" fill="#FFB6C1" />
            </svg>
          </div>
          <div>
            <h1 className="font-bold text-[#172940] text-lg">{projectInfo.name}</h1>
            <p className="text-[#6644FF] text-sm">{projectInfo.description}</p>
          </div>
        </div>

        {/* Login Form */}
        <div>
          <h2 className="text-3xl font-bold text-[#172940] mb-8">Sign In</h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Input
                type="email"
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 bg-white border-gray-200 focus:ring-2 focus:ring-[#6644FF] focus:border-[#6644FF] rounded-lg"
              />
            </div>

            <div className="space-y-2">
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12 bg-white border-gray-200 focus:ring-2 focus:ring-[#6644FF] focus:border-[#6644FF] rounded-lg pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-red-500 text-sm">{error}</p>
            )}

            <div className="flex items-center gap-4">
              <Button
                type="submit"
                disabled={isLoading}
                className="h-12 px-8 bg-[#6644FF] hover:bg-[#5533EE] text-white font-medium rounded-lg transition-colors"
              >
                {isLoading ? 'Signing In...' : 'Sign In'}
              </Button>
              <a
                href="#"
                className="text-gray-500 hover:text-[#6644FF] text-sm transition-colors"
              >
                Forgot Password
              </a>
            </div>
          </form>
        </div>

        {/* Not Authenticated */}
        <div className="mt-auto pt-16">
          <div className="flex items-center gap-2 text-gray-400">
            <Lock className="w-4 h-4" />
            <span className="text-sm">Not Authenticated</span>
          </div>
        </div>
      </div>

      {/* Right Side - Gradient Background */}
      <div className="w-[55%] bg-gradient-to-br from-[#F8F9FC] via-[#E9E4FF] to-[#FCE7F3] relative overflow-hidden">
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#8B5CF6]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/3 w-80 h-80 bg-[#EC4899]/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-[#6644FF]/15 rounded-full blur-3xl" />
        
        {/* Login Info Card */}
        <div className="absolute bottom-8 right-8 bg-[#374151]/80 backdrop-blur-sm text-white p-4 rounded-lg">
          <p className="text-sm font-medium mb-1">Login Info</p>
          <p className="text-sm text-gray-300">{loginCredentials.email}</p>
          <p className="text-sm text-gray-300">{loginCredentials.password}</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
