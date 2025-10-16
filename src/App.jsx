import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  
  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth);
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  const isHorizontal = screenWidth > 768;
  
  // Sample student/user data
  const studentInfo = {
    name: "John Doe",
    id: "STU12345",
    email: "john.doe@example.com",
    course: "Computer Science",
    year: "3rd Year"
  };
  
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          E-Commerce Dashboard
        </h1>
        
        <div className="bg-white rounded-lg shadow-md p-6 mb-4">
          <p className="text-sm text-gray-600 mb-2">
            Current Screen Width: <span className="font-semibold">{screenWidth}px</span>
          </p>
          <p className="text-sm text-gray-600">
            Layout Mode: <span className="font-semibold">{isHorizontal ? 'Horizontal (Desktop)' : 'Vertical (Mobile)'}</span>
          </p>
        </div>
        
        {isHorizontal ? (
          // Horizontal Layout for screens > 768px
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Student Information</h2>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-center">
                  <span className="font-medium text-gray-700 w-32">Name:</span>
                  <span className="text-gray-600">{studentInfo.name}</span>
                </div>
                <div className="flex items-center">
                  <span className="font-medium text-gray-700 w-32">Student ID:</span>
                  <span className="text-gray-600">{studentInfo.id}</span>
                </div>
                <div className="flex items-center">
                  <span className="font-medium text-gray-700 w-32">Email:</span>
                  <span className="text-gray-600">{studentInfo.email}</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center">
                  <span className="font-medium text-gray-700 w-32">Course:</span>
                  <span className="text-gray-600">{studentInfo.course}</span>
                </div>
                <div className="flex items-center">
                  <span className="font-medium text-gray-700 w-32">Year:</span>
                  <span className="text-gray-600">{studentInfo.year}</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          // Vertical Layout for screens < 768px
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Student Information</h2>
            <div className="space-y-4">
              <div className="border-b pb-3">
                <span className="block font-medium text-gray-700 mb-1">Name</span>
                <span className="text-gray-600">{studentInfo.name}</span>
              </div>
              <div className="border-b pb-3">
                <span className="block font-medium text-gray-700 mb-1">Student ID</span>
                <span className="text-gray-600">{studentInfo.id}</span>
              </div>
              <div className="border-b pb-3">
                <span className="block font-medium text-gray-700 mb-1">Email</span>
                <span className="text-gray-600">{studentInfo.email}</span>
              </div>
              <div className="border-b pb-3">
                <span className="block font-medium text-gray-700 mb-1">Course</span>
                <span className="text-gray-600">{studentInfo.course}</span>
              </div>
              <div className="pb-3">
                <span className="block font-medium text-gray-700 mb-1">Year</span>
                <span className="text-gray-600">{studentInfo.year}</span>
              </div>
            </div>
          </div>
        )}
        
        <div className="mt-6 text-center text-sm text-gray-500">
          Resize your browser window to see the layout change at 768px breakpoint
        </div>
      </div>
    </div>
  );
}

export default App;