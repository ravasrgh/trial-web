import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';

interface Project {
id: number
name: string
}

export default function ProjectSidebar() {
    const [activeProjectId, setActiveProjectId] = useState<number>(1)

    const [projects, setProjects] = useState<Project[]>([]);

    useEffect(() => {
        async function getProjects() {
            const { data } = await supabase.from('projects').select();

            if (data) {
                setProjects(data);
            }
        }

        getProjects(); 
    }, []); 

return (
    <div className="h-full flex flex-col bg-gray-800 text-white p-4">
    {/* Title */}
    <h2 className="text-xl font-bold mb-6">My Projects</h2>

    {/* Project List */}
    <div className="flex-1">
        <ul className="space-y-2">
        {projects.map((project) => (
            <Link to={`/projects/${project.id}`} key={project.id}>
                <li
                    className={`
                        w-full text-left px-3 py-2 rounded
                        transition-colors duration-150 cursor-pointer
                        ${activeProjectId === project.id
                            ? 'bg-gray-700'
                            : 'hover:bg-gray-700/50'
                        }
                    `}
                >
                    {project.name}
                </li>
            </Link>
        ))}
        </ul>
    </div>

    {/* New Project Button */}
    <button
        className="
        mt-4 w-full
        flex items-center justify-center
        gap-2 px-4 py-2 rounded
        bg-blue-600 hover:bg-blue-700
        transition-colors duration-150
        "
    >
        <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5"
        viewBox="0 0 20 20"
        fill="currentColor"
        >
        <path
            fillRule="evenodd"
            d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
            clipRule="evenodd"
        />
        </svg>
        New Project
    </button>
    </div>
)
}
