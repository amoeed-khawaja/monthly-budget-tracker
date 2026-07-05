import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { RecordForm, type RecordFormValues } from '../components/records/RecordForm';
import { saveRecord } from '../services/storage';

function createId(): string {
  return crypto.randomUUID();
}

export function AddRecordPage() {
  const navigate = useNavigate();
  const [successMessage, setSuccessMessage] = useState('');

  function handleSubmit(values: RecordFormValues) {
    const amount = Number.parseFloat(values.amount);

    saveRecord({
      id: createId(),
      title: values.title.trim(),
      amount,
      type: values.type,
      date: values.date,
      notes: values.notes.trim() || undefined,
    });

    setSuccessMessage('Record saved successfully!');

    window.setTimeout(() => {
      navigate('/', { replace: true });
    }, 1200);
  }

  return (
    <div className="page">
      <h1 className="page__title">Add Record</h1>
      <p className="page__subtitle">Track money spent or received</p>

      {successMessage && (
        <p className="form__success" role="status">
          {successMessage}
        </p>
      )}

      <RecordForm onSubmit={handleSubmit} submitLabel="Save Record" />
    </div>
  );
}
