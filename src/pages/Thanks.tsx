
import { useEffect } from 'react';
import { Check } from 'lucide-react';

const Thanks = () => {
  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.href = 'https://www.netflix.com';
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="px-6 py-6 lg:px-12">
        <div className="flex justify-center items-center">
          <h1 className="text-red-600 text-3xl lg:text-4xl font-bold tracking-tight">NETFLIX</h1>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex items-center justify-center min-h-[calc(100vh-120px)] px-6">
        <div className="text-center max-w-md">
          {/* Success Icon */}
          <div className="flex items-center justify-center mb-8">
            <div className="bg-green-600 p-4 rounded-full">
              <Check className="text-white" size={32} />
            </div>
          </div>

          {/* Success Message */}
          <h2 className="text-3xl font-semibold mb-4">Welcome to Netflix!</h2>
          <p className="text-gray-300 text-lg mb-6">
            Your payment has been processed successfully.
          </p>
          <p className="text-gray-400 text-base mb-8">
            You're all set to start streaming thousands of movies and TV shows.
          </p>

          {/* Redirect Notice */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6">
            <p className="text-gray-300 text-sm">
              You'll be redirected to Netflix in a few seconds...
            </p>
            <div className="mt-4">
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div className="bg-red-600 h-2 rounded-full animate-pulse" style={{ width: '100%' }}></div>
              </div>
            </div>
          </div>

          {/* Manual Link */}
          <div className="mt-6">
            <a 
              href="https://www.netflix.com"
              className="text-red-500 hover:text-red-400 underline text-sm transition-colors"
            >
              Click here if you're not redirected automatically
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Thanks;
