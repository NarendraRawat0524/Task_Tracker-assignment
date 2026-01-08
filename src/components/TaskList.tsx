import { Calendar, Trash2, CheckCircle, Circle } from 'lucide-react';
import type { Task } from '../types/task';

interface TaskListProps {
  tasks: Task[];
  onToggleStatus: (id: string, currentStatus: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export default function TaskList({ tasks, onToggleStatus, onDelete }: TaskListProps) {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'Low':
        return 'bg-green-100 text-green-700 border-green-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const isOverdue = (dueDate: string, status: string) => {
    if (status === 'Completed') return false;
    return new Date(dueDate) < new Date(new Date().setHours(0, 0, 0, 0));
  };

  if (tasks.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks yet</h3>
        <p className="text-gray-500">Create your first task to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <div
          key={task.id}
          className={`bg-white rounded-xl shadow-sm border transition-all hover:shadow-md ${
            task.status === 'Completed' ? 'border-gray-200 opacity-75' : 'border-gray-200'
          }`}
        >
          <div className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3 flex-1 min-w-0">
                <button
                  onClick={() => onToggleStatus(task.id, task.status)}
                  className="mt-1 flex-shrink-0 text-gray-400 hover:text-blue-600 transition-colors"
                  aria-label={task.status === 'Completed' ? 'Mark as pending' : 'Mark as completed'}
                >
                  {task.status === 'Completed' ? (
                    <CheckCircle className="w-6 h-6 text-green-600 fill-green-100" />
                  ) : (
                    <Circle className="w-6 h-6" />
                  )}
                </button>

                <div className="flex-1 min-w-0">
                  <h3 className={`text-base font-semibold mb-1.5 ${
                    task.status === 'Completed' ? 'text-gray-500 line-through' : 'text-gray-900'
                  }`}>
                    {task.title}
                  </h3>

                  {task.description && (
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {task.description}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center gap-3">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium border ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>

                    <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                      isOverdue(task.due_date, task.status)
                        ? 'text-red-600'
                        : task.status === 'Completed'
                        ? 'text-gray-500'
                        : 'text-gray-600'
                    }`}>
                      <Calendar className="w-3.5 h-3.5" />
                      {formatDate(task.due_date)}
                      {isOverdue(task.due_date, task.status) && (
                        <span className="text-red-600 font-semibold ml-1">(Overdue)</span>
                      )}
                    </span>

                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium ${
                      task.status === 'Completed'
                        ? 'bg-green-50 text-green-700 border border-green-200'
                        : 'bg-blue-50 text-blue-700 border border-blue-200'
                    }`}>
                      {task.status}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onDelete(task.id)}
                className="flex-shrink-0 p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                aria-label="Delete task"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
