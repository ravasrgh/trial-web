import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../supabaseClient';

interface Task {
  id: number;
  name: string;
  status: string;
}

export default function KanbanBoard() {
  const { projectId } = useParams<{ projectId: string }>();
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    async function getTasks() {
      const { data } = await supabase
        .from('tasks')
        .select('*')
        .eq('project_id', projectId);
      
      console.log('Fetched data:', data); 

      if (data) {
        setTasks(data);
      }
    }

    if (projectId) {
      getTasks();
    }
  }, [projectId]);

  const columns = ['To Do', 'In Progress', 'Done'];

  return (
    <div className="h-full p-6">
      <div className="flex gap-6 h-full">
        {columns.map((status) => (
          <div
            key={status}
            className="flex-1 min-w-[300px] bg-gray-800 rounded-lg p-4"
          >
            {/* Column Header */}
            <h3 className="text-lg font-semibold text-white mb-4">
              {status}
            </h3>

            {/* Task Container */}
            <div className="space-y-3">
              {tasks
                .filter((task) => task.status === status) 
                .map((task) => (
                  <div
                    key={task.id}
                    className="
                      bg-gray-700 rounded-md p-4
                      shadow-sm hover:shadow-md
                      transition-all duration-200
                      cursor-pointer
                    "
                  >
                    <h4 className="text-white font-medium">
                      {task.name}
                    </h4>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}