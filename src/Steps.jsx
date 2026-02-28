import React, { useState } from 'react';
import './Steps.css';

const Steps = () => {
  const [entries, setEntries] = useState([
    { date: '2019-07-20', distance: 5.7 },
    { date: '2019-07-19', distance: 14.2 },
    { date: '2019-07-18', distance: 3.4 }
  ]);
  const [formData, setFormData] = useState({ date: '', distance: '' });
  const [editingEntry, setEditingEntry] = useState(null);

  const formatDate = (dateStr) => {
    const [year, month, day] = dateStr.split('-');
    return `${day}.${month}.${year}`;
  };

  const parseDate = (dateStr) => {
    const parts = dateStr.split('.');
    if (parts.length !== 3) return null;
    const day = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1;
    let year = parseInt(parts[2], 10);
    if (parts[2].length === 2) {
      year += 2000;
    }
    const date = new Date(Date.UTC(year, month, day));
    if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month || date.getUTCDate() !== day) return null;
    return date.toISOString().split('T')[0];
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const parsedDate = parseDate(formData.date);
    if (!parsedDate || isNaN(parseFloat(formData.distance))) return;
    const distance = parseFloat(formData.distance);
    if (editingEntry) {
      // Editing existing entry
      const newEntries = entries.map(entry =>
        entry.date === editingEntry ? { ...entry, date: parsedDate, distance } : entry
      ).sort((a, b) => new Date(b.date) - new Date(a.date));
      setEntries(newEntries);
      setEditingEntry(null);
    } else {
      // Adding new entry
      const existingIndex = entries.findIndex(entry => entry.date === parsedDate);
      if (existingIndex !== -1) {
        const newEntries = [...entries];
        newEntries[existingIndex].distance += distance;
        setEntries(newEntries);
      } else {
        const newEntry = { date: parsedDate, distance };
        const newEntries = [...entries, newEntry].sort((a, b) => new Date(b.date) - new Date(a.date));
        setEntries(newEntries);
      }
    }
    setFormData({ date: '', distance: '' });
  };

  const handleDelete = (date) => {
    setEntries(entries.filter(entry => entry.date !== date));
  };

  const handleEdit = (entry) => {
    setEditingEntry(entry.date);
    setFormData({ date: formatDate(entry.date), distance: entry.distance.toString() });
  };

  return (
    <div className="container">
      <div className="form-container">
        <form id="trainingForm" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="date">Дата (ДД.ММ.ГГ)</label>
              <input
                type="text"
                id="date"
                name="date"
                placeholder="20.07.2019"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="distance">Пройдено км</label>
              <input
                type="number"
                id="distance"
                name="distance"
                placeholder="5.7"
                step="0.1"
                min="0"
                value={formData.distance}
                onChange={(e) => setFormData({ ...formData, distance: e.target.value })}
                required
              />
            </div>

            <button type="submit" className="submit-btn">{editingEntry ? 'Сохранить' : 'OK'}</button>
          </div>
        </form>
      </div>

      <div className="data-table">
        <div className="table-header">
          <div className="data-cols-header">
            <div className="col-date">Дата (ДД.ММ.ГГ)</div>
            <div className="col-distance">Пройдено км</div>
          </div>
          <div className="col-actions">Действия</div>
        </div>

        <div className="table-body" id="tableBody">
          {entries.length === 0 ? (
            <div className="empty-state">Нет данных о тренировках</div>
          ) : (
            entries.map((entry, index) => (
              <div className="table-row" key={entry.date}>
                <div className="data-cols">
                  <div className="col-date">{formatDate(entry.date)}</div>
                  <div className="col-distance">{entry.distance.toFixed(1)}</div>
                </div>
                <div className="col-actions">
                  <button
                    className="action-btn edit-btn"
                    title="Редактировать"
                    onClick={() => handleEdit(entry)}
                  >
                    ✎
                  </button>
                  <button
                    className="action-btn delete-btn"
                    title="Удалить"
                    onClick={() => handleDelete(entry.date)}
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Steps;
