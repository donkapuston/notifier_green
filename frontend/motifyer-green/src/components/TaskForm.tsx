import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { FormData } from '../types/task';

interface TaskFormProps {
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  isEditing: boolean;
  setIsEditing: React.Dispatch<React.SetStateAction<boolean>>;
  onSubmit: (e: React.FormEvent) => Promise<void>;
}

const TaskForm: React.FC<TaskFormProps> = ({
  formData,
  setFormData,
  isEditing,
  setIsEditing,
  onSubmit
}) => {
  const handleCancel = () => {
    setFormData({
      id: null,
      title: '',
      description: '',
      startDate: new Date(),
      recurrence: 0
    });
    setIsEditing(false);
  };

  const handleDateChange = (date: Date | null) => {
    setFormData({
      ...formData,
      startDate: date || new Date()
    });
  };

  return (
    <div className="mb-4">
      <h1>{isEditing ? 'Редактировать задачу' : 'Создать задачу'}</h1>
      <form onSubmit={onSubmit}>
        <div className="mb-3">
          <label className="form-label">Название</label>
          <input
            type="text"
            className="form-control"
            value={formData.title}
            onChange={e => setFormData({ ...formData, title: e.target.value })}
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Описание</label>
          <input
            type="text"
            className="form-control"
            value={formData.description}
            onChange={e => setFormData({ ...formData, description: e.target.value })}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Дата и время</label>
          <DatePicker
            selected={formData.startDate}
            onChange={handleDateChange}
            showTimeSelect
            dateFormat="Pp"
            className="form-control"
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Повторяемость</label>
          <select
            className="form-control"
            value={formData.recurrence}
            onChange={e => setFormData({ ...formData, recurrence: parseInt(e.target.value) })}
          >
            <option value={0}>Нет</option>
            <option value={1}>Ежемесячно</option>
            <option value={2}>Ежегодно</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary">
          {isEditing ? 'Сохранить' : 'Создать'}
        </button>
        {isEditing && (
          <button type="button" className="btn btn-secondary ms-2" onClick={handleCancel}>
            Отмена
          </button>
        )}
      </form>
    </div>
  );
};

export default TaskForm;