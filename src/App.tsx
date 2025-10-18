import ProjectSidebar from './components/ProjectSidebar.tsx'; 
import { Routes, Route, Link } from 'react-router-dom';
import KanbanBoard from './components/KanbanBoard'; 
import './App.css'

function App() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Main layout container */}
      <div className="flex">
        {/* Sidebar */}
        <ProjectSidebar />

        {/* Main Content Area */}
        <main className="flex-1 min-h-screen bg-gray-900 p-8 ml-[250px]">
          <Routes>
            {/* Route for the main dashboard */}
            <Route
              path="/"
              element={
                <div className="max-w-7xl mx-auto">
                  <h2 className="text-2xl font-bold mb-6">Welcome to Your Dashboard</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Your dashboard cards */}
                    <div className="bg-gray-800 p-6 rounded-lg">
                      <h3 className="text-lg font-semibold mb-2">Deep Work Sessions</h3>
                      <p className="text-gray-400">Track and analyze your focus time</p>
                    </div>
                    <div className="bg-gray-800 p-6 rounded-lg">
                      <h3 className="text-lg font-semibold mb-2">Projects Overview</h3>
                      <p className="text-gray-400">Monitor your ongoing projects</p>
                    </div>
                    <div className="bg-gray-800 p-6 rounded-lg">
                      <h3 className="text-lg font-semibold mb-2">Progress Stats</h3>
                      <p className="text-gray-400">View your productivity metrics</p>
                    </div>
                  </div>
                </div>
              }
            />
            
            <Route path="/projects/:projectId" element={<KanbanBoard />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}

export default App
