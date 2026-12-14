import {useEffect, useState} from 'react';
import {CURRENT_USER, formatDateVN} from './utils.js';

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState(null);
  const [confirmBooking, setConfirmBooking] = useState(null);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch(`/api/bookings?owner=${encodeURIComponent(CURRENT_USER)}`)
      .then((response) => {
        if (!response.ok) throw new Error('Không thể tải lịch đặt phòng');
        return response.json();
      })
      .then((data) => {
        if (active) setBookings(data);
      })
      .catch(() => {
        if (active) setFeedback({type: 'error', text: 'Không thể tải danh sách lịch của bạn'});
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!confirmBooking) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !cancelling) {
        setConfirmBooking(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [confirmBooking, cancelling]);

  const handleConfirmCancel = async () => {
    if (!confirmBooking || cancelling) return;
    setCancelling(true);
    setFeedback(null);
    try {
      const response = await fetch(`/api/bookings/${confirmBooking.id}/cancel`, {method: 'PATCH'});
      const result = await response.json();
      if (!response.ok) {
        setFeedback({type: 'error', text: result.error || 'Không thể hủy lịch đặt phòng'});
        setConfirmBooking(null);
        return;
      }
      setBookings((prev) =>
        prev.map((item) => (item.id === confirmBooking.id ? {...item, status: 'cancelled'} : item)),
      );
      setFeedback({type: 'success', text: `Đã hủy lịch "${confirmBooking.title}" thành công`});
      setConfirmBooking(null);
    } catch {
      setFeedback({type: 'error', text: 'Không thể kết nối máy chủ để hủy lịch'});
      setConfirmBooking(null);
    } finally {
      setCancelling(false);
    }
  };

  return (
    <section>
      <h1 className="page-title">Lịch của tôi</h1>

      {feedback && (
        <p
          role={feedback.type === 'error' ? 'alert' : 'status'}
          className={`feedback-banner ${feedback.type === 'error' ? 'feedback-error' : 'feedback-success'}`}
        >
          {feedback.text}
        </p>
      )}

      {loading ? (
        <p className="state-text">Đang tải lịch đặt phòng...</p>
      ) : bookings.length === 0 ? (
        <p className="state-text">Bạn chưa có lịch đặt phòng nào.</p>
      ) : (
        <div className="card-grid">
          {bookings.map((booking) => {
            const isCancelled = booking.status === 'cancelled';
            return (
              <article className="card" key={booking.id}>
                <h2 className="card-title">{booking.title}</h2>
                <p className="card-meta">{booking.roomName}</p>
                <p className="card-text">
                  {formatDateVN(booking.date)} · {booking.startTime}–{booking.endTime}
                </p>
                <div className="card-status-row">
                  <span className={`status-badge ${isCancelled ? 'status-cancelled' : 'status-active'}`}>
                    {isCancelled ? 'Đã hủy' : 'Đã đặt'}
                  </span>
                </div>
                {!isCancelled && (
                  <div className="card-actions">
                    <button
                      type="button"
                      className="btn-cancel"
                      onClick={() => {
                        setFeedback(null);
                        setConfirmBooking(booking);
                      }}
                    >
                      Hủy lịch
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {confirmBooking && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={() => {
            if (!cancelling) setConfirmBooking(null);
          }}
        >
          <div
            className="modal-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <h2 id="cancel-modal-title" className="modal-title">
              Xác nhận hủy lịch
            </h2>
            <p className="modal-body">
              Bạn có chắc chắn muốn hủy lịch <strong>{confirmBooking.title}</strong> tại {confirmBooking.roomName} vào{' '}
              {formatDateVN(confirmBooking.date)} ({confirmBooking.startTime}–{confirmBooking.endTime})?
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn-secondary"
                disabled={cancelling}
                onClick={() => setConfirmBooking(null)}
              >
                Không, giữ lại
              </button>
              <button type="button" className="btn-primary" disabled={cancelling} onClick={handleConfirmCancel}>
                {cancelling ? 'Đang hủy...' : 'Xác nhận hủy'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
