import React from 'react';
import { Task } from '../types/task';

interface TaskTableProps {
  tasks: Task[];
  currentPage: number;
  tasksPerPage: number;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
}

const TaskTable: React.FC<TaskTableProps> = ({
  tasks,
  currentPage,
  tasksPerPage,
  onEdit,
  onDelete,
  setCurrentPage
}) => {
  const indexOfLastTask = currentPage * tasksPerPage;
  const indexOfFirstTask = indexOfLastTask - tasksPerPage;
  const currentTasks = tasks.slice(indexOfFirstTask, indexOfLastTask);
  const totalPages = Math.ceil(tasks.length / tasksPerPage);

  const paginate = (pageNumber: number) => setCurrentPage(pageNumber);

  return (
    <>
      <h2>Список задач</h2>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Название</th>
            <th>Описание</th>
            <th>Дата</th>
            <th>Повторяемость</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {currentTasks.map(task => (
            <tr key={task.id}>
              <td>{task.id}</td>
              <td>{task.title}</td>
              <td>{task.description}</td>
              <td>{new Date(task.startDate).toLocaleString()}</td>
              <td>
                {task.recurrence === 0 ? 'Нет' : task.recurrence === 1 ? 'Ежемесячно' : 'Ежегодно'}
              </td>
              <td>
                <button className="btn btn-warning me-2" onClick={() => onEdit(task)}>
                  Редактировать
                </button>
                <button className="btn btn-danger" onClick={() => onDelete(task.id)}>
                  Удалить
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {totalPages > 1 && (
        <nav>
          <ul className="pagination">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <li
                key={page}
                className={`page-item ${currentPage === page ? 'active' : ''}`}
              >
                <button className="page-link" onClick={() => paginate(page)}>
                  {page}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  );
};

export default TaskTable;