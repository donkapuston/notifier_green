import React, { useState } from 'react';
import { createRecipient } from '../services/api';

const RecipientForm: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createRecipient(email);
      setEmail('');
      alert('Получатель добавлен!');
    } catch (error) {
      console.error('Error adding recipient:', error);
      alert('Ошибка при добавлении получателя');
    }
  };

  return (
    <div className="mb-4">
      <h2>Добавить получателя</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Добавить
        </button>
      </form>
    </div>
  );
};

export default RecipientForm;