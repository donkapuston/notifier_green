import axios from 'axios';
import { Task, FormData, Recipient } from '../types/task';

const TASKS_API_URL = 'http://localhost:5194/api/Tasks';
const RECIPIENTS_API_URL = 'http://localhost:5194/api/Recipients';

export const fetchTasks = async (): Promise<Task[]> => {
  const response = await axios.get<Task[]>(TASKS_API_URL);
  return response.data;
};

export const createTask = async (formData: FormData): Promise<void> => {
  const payload = {
    title: formData.title,
    description: formData.description,
    startDate: formData.startDate.toISOString(),
    recurrence: formData.recurrence
  };
  await axios.post(TASKS_API_URL, payload);
};

export const updateTask = async (id: string, formData: FormData): Promise<void> => {
  const payload = {
    title: formData.title,
    description: formData.description,
    startDate: formData.startDate.toISOString(),
    recurrence: formData.recurrence
  };
  await axios.put(`${TASKS_API_URL}/${id}`, payload);
};

export const deleteTask = async (id: string): Promise<void> => {
  await axios.delete(`${TASKS_API_URL}/${id}`);
};

export const fetchRecipients = async (): Promise<Recipient[]> => {
  const response = await axios.get<Recipient[]>(RECIPIENTS_API_URL);
  return response.data;
};

export const createRecipient = async (email: string): Promise<void> => {
  await axios.post(RECIPIENTS_API_URL, { email });
};

export const deleteRecipient = async (id: string): Promise<void> => {
  await axios.delete(`${RECIPIENTS_API_URL}/${id}`);
};