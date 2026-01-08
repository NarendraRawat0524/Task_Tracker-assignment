import { Filter, ArrowUpDown } from 'lucide-react';
import type { Status, Priority } from '../types/task';

interface TaskFiltersProps {
  statusFilter: Status | 'All';
  priorityFilter: Priority | 'All';
  sortBy: 'due_date' | 'created_at' | 'priority';
  onStatusFilterChange: (status: Status | 'All') => void;
  onPriorityFilterChange: (priority: Priority | 'All') => void;
  onSortChange: (sort: 'due_date' | 'created_at' | 'priority') => void;
}

export default function TaskFilters({
  statusFilter,
  priorityFilter,
  sortBy,
  onStatusFilterChange,
  onPriorityFilterChange,
  onSortChange,
}: TaskFiltersProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
      <div className="flex items-center gap-2 mb-4">
        <Filter className="w-5 h-5 text-gray-600" />
        <h3 className="text-base font-semibold text-gray-800">Filters & Sort</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label htmlFor="statusFilter" className="block text-sm font-medium text-gray-700 mb-1.5">
            Status
          </label>
          <select
            id="statusFilter"
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value as Status | 'All')}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-opacity-20 focus:outline-none transition-colors text-sm"
          >
            <option value="All">All Status</option>
            <option value="Pending">Pending</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div>
          <label htmlFor="priorityFilter" className="block text-sm font-medium text-gray-700 mb-1.5">
            Priority
          </label>
          <select
            id="priorityFilter"
            value={priorityFilter}
            onChange={(e) => onPriorityFilterChange(e.target.value as Priority | 'All')}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-opacity-20 focus:outline-none transition-colors text-sm"
          >
            <option value="All">All Priorities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>

        <div>
          <label htmlFor="sortBy" className="block text-sm font-medium text-gray-700 mb-1.5">
            <ArrowUpDown className="w-3.5 h-3.5 inline mr-1" />
            Sort By
          </label>
          <select
            id="sortBy"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as 'due_date' | 'created_at' | 'priority')}
            className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500 focus:ring-opacity-20 focus:outline-none transition-colors text-sm"
          >
            <option value="due_date">Due Date</option>
            <option value="created_at">Created Date</option>
            <option value="priority">Priority</option>
          </select>
        </div>
      </div>
    </div>
  );
}
