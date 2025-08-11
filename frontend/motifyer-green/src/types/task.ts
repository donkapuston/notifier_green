export interface Task {
  id: string;
  title: string;
  description: string;
  startDate: string; // ISO строка
  recurrence: number;
}

export interface Recipient {
  id: string;
  email: string;
}

export interface FormData {
  id: string | null;
  title: string;
  description: string;
  startDate: Date;
  recurrence: number;
}