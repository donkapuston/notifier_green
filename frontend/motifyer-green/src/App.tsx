import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import TaskForm from './components/TaskForm';
import TaskTable from './components/TaskTable';
import RecipientForm from './components/RecipientForm';
import RecipientTable from './components/RecipientTable';
import { Task, FormData, Recipient } from './types/task';
import { fetchTasks, createTask, updateTask, deleteTask, fetchRecipients, createRecipient, deleteRecipient } from './services/api';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [recipients, setRecipients] = useState<Recipient[]>([]);
  const [formData, setFormData] = useState<FormData>({
    id: null,
    title: '',
    description: '',
    startDate: new Date(),
    recurrence: 0
  });
  const [isEditing, setIsEditing] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const tasksPerPage = 5;

  useEffect(() => {
    const loadData = async () => {
      try {
        const tasks = await fetchTasks();
        const recipients = await fetchRecipients();
        setTasks(tasks);
        setRecipients(recipients);
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };
    loadData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isEditing && formData.id) {
        await updateTask(formData.id, formData);
      } else {
        await createTask(formData);
      }
      setFormData({
        id: null,
        title: '',
        description: '',
        startDate: new Date(),
        recurrence: 0
      });
      setIsEditing(false);
      const tasks = await fetchTasks();
      setTasks(tasks);
    } catch (error) {
      console.error('Error saving task:', error);
    }
  };

  const handleEdit = (task: Task) => {
    setFormData({
      id: task.id,
      title: task.title,
      description: task.description,
      startDate: new Date(task.startDate),
      recurrence: task.recurrence
    });
    setIsEditing(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Удалить задачу?')) {
      try {
        await deleteTask(id);
        const tasks = await fetchTasks();
        setTasks(tasks);
      } catch (error) {
        console.error('Error deleting task:', error);
      }
    }
  };

  const handleDeleteRecipient = async (id: string) => {
    if (window.confirm('Удалить получателя?')) {
      try {
        await deleteRecipient(id);
        const recipients = await fetchRecipients();
        setRecipients(recipients);
      } catch (error) {
        console.error('Error deleting recipient:', error);
      }
    }
  };

  return (
    <div className="container mt-4">
      <TaskForm
        formData={formData}
        setFormData={setFormData}
        isEditing={isEditing}
        setIsEditing={setIsEditing}
        onSubmit={handleSubmit}
      />
      <TaskTable
        tasks={tasks}
        currentPage={currentPage}
        tasksPerPage={tasksPerPage}
        onEdit={handleEdit}
        onDelete={handleDelete}
        setCurrentPage={setCurrentPage}
      />
      <RecipientForm />
      <RecipientTable recipients={recipients} onDelete={handleDeleteRecipient} />
    </div>
  );
};

export default App;