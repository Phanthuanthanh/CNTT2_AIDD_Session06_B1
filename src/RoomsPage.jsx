import {useEffect, useState} from 'react';
import {formatDateVN} from './utils.js';

export default function RoomsPage({selectedDate, onDateChange, onBookRoom}) {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    fetch(`/api/rooms?date=${encodeURIComponent(selectedDate)}`)
      .then((response) => {
        if (!response.ok) throw new Error('Không thể tải danh sách phòng');
        return response.json();
      })
      .then((data) => {
        if (active) setRooms(data);
      })
      .catch(() => {
        if (active) setError('Không thể tải danh sách phòng họp');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [selectedDate]);

  return (
    <section>
      <h1 className="page-title">Phòng họp</h1>
      <div className="toolbar">
        <label className="date-pill">
          <span>Ngày: {formatDateVN(selectedDate)}</span>
          <input
            type="date"
            className="date-pill-input"
            aria-label="Chọn ngày"
            value={selectedDate}
            onChange={(event) => {
              if (event.target.value) onDateChange(event.target.value);
            }}
            onClick={(event) => {
              try {
                event.currentTarget.showPicker?.();
              } catch {
                // Ignore if browser blocks programmatic picker
              }
            }}
          />
        </label>
      </div>

      {error && (
        <p role="alert" className="feedback-banner feedback-error">
          {error}
        </p>
      )}

      {loading ? (
        <p className="state-text">Đang tải danh sách phòng họp...</p>
      ) : (
        <div className="card-grid">
          {rooms.map((room) => (
            <article className="card" key={room.id}>
              <h2 className="card-title">{room.name}</h2>
              <p className="card-meta">Sức chứa: {room.capacity} người</p>
              <div className="card-slots">
                {room.bookings && room.bookings.length > 0 ? (
                  room.bookings.map((slot) => (
                    <p className="card-text" key={slot.id}>
                      {slot.startTime}–{slot.endTime} đã đặt
                    </p>
                  ))
                ) : (
                  <p className="card-text">Còn trống cả ngày</p>
                )}
              </div>
              <div className="card-actions">
                <button type="button" className="btn-primary" onClick={() => onBookRoom(room.id, selectedDate)}>
                  Đặt phòng này
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
