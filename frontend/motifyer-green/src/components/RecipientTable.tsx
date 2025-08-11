import React from 'react';
import { Recipient } from '../types/task';

interface RecipientTableProps {
  recipients: Recipient[];
  onDelete: (id: string) => void;
}

const RecipientTable: React.FC<RecipientTableProps> = ({ recipients, onDelete }) => {
  return (
    <>
      <h2>Список получателей</h2>
      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Email</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {recipients.map(recipient => (
            <tr key={recipient.id}>
              <td>{recipient.id}</td>
              <td>{recipient.email}</td>
              <td>
                <button className="btn btn-danger" onClick={() => onDelete(recipient.id)}>
                  Удалить
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default RecipientTable;