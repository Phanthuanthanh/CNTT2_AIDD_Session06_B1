import {useEffect, useState} from 'react';
import {CURRENT_USER, DEFAULT_BOOKING_DATE} from './utils.js';

const createInitialForm = (roomId = '1', date = DEFAULT_BOOKING_DATE) => ({
  roomId: String(roomId),
  owner: CURRENT_USER,
  title: '',
  date,
  startTime: '09:00',
  endTime: '10:00',
});

export default function BookingForm({prefill}) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState(() => createInitialForm(prefill?.roomId, prefill?.date));
  const [statusMessage, setStatusMessage] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/rooms')
      .then((response) => {
        if (!response.ok) throw new Error('Không thể tải danh sách phòng');
        return response.json();
      })
      .then((data) => {
        if (active) setRooms(data);
      })
      .catch(() => {
        if (active) setStatusMessage({type: 'error', text: 'Không thể tải danh sách phòng họp'});
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!prefill || prefill.version === 0) return;
    setForm((prev) => ({
      ...prev,
      roomId: String(prefill.roomId),
      date: prefill.date || prev.date,
    }));
    setStatusMessage(null);
  }, [prefill]);

  const field = (name) => ({
    value: form[name],
    onChange: (event) => setForm({...form, [name]: event.target.value}),
  });

  const submit = async (event) => {
    event.preventDefault();
    if (!form.title.trim()) {
      setStatusMessage({type: 'error', text: 'Vui lòng nhập nội dung cuộc họp'});
      return;
    }
    if (!form.date) {
      setStatusMessage({type: 'error', text: 'Vui lòng chọn ngày họp'});
      return;
    }
    if (!form.startTime || !form.endTime || form.endTime <= form.startTime) {
      setStatusMessage({type: 'error', text: 'Giờ kết thúc phải sau giờ bắt đầu'});
      return;
    }

    setSubmitting(true);
    setStatusMessage(null);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {'content-type': 'application/json'},
        body: JSON.stringify({...form, title: form.title.trim()}),
      });
      const result = await response.json();
      if (response.ok) {
        setStatusMessage({type: 'success', text: 'Đã đặt phòng thành công'});
        setForm((prev) => ({...prev, title: ''}));
      } else {
        setStatusMessage({type: 'error', text: result.error || 'Không thể đặt phòng'});
      }
    } catch {
      setStatusMessage({type: 'error', text: 'Không thể kết nối máy chủ để đặt phòng'});
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section>
      <h1 className="page-title">Đặt phòng</h1>
      <div className="form-card">
        <form className="booking-form" onSubmit={submit} noValidate>
          <label className="form-field">
            <span className="form-label">Phòng</span>
            <select {...field('roomId')}>
              {rooms.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.name}
                </option>
              ))}
            </select>
          </label>
          <label className="form-field">
            <span className="form-label">Nội dung</span>
            <input type="text" placeholder="Nhập nội dung cuộc họp" {...field('title')} />
          </label>
          <label className="form-field">
            <span className="form-label">Ngày</span>
            <input type="date" {...field('date')} />
          </label>
          <div className="form-time-row">
            <label className="form-field">
              <span className="form-label">Từ</span>
              <input type="time" {...field('startTime')} />
            </label>
            <label className="form-field">
              <span className="form-label">Đến</span>
              <input type="time" {...field('endTime')} />
            </label>
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? 'Đang đặt...' : 'Đặt phòng'}
            </button>
          </div>
          {statusMessage && (
            <p
              role={statusMessage.type === 'error' ? 'alert' : 'status'}
              className={`feedback-banner ${statusMessage.type === 'error' ? 'feedback-error' : 'feedback-success'}`}
            >
              {statusMessage.text}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
