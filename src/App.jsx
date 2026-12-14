import {useEffect, useState} from 'react';
import BookingForm from './BookingForm.jsx';
import RoomsPage from './RoomsPage.jsx';
import MyBookingsPage from './MyBookingsPage.jsx';
import {DEFAULT_BOOKING_DATE, DEFAULT_ROOMS_DATE} from './utils.js';

const TABS = [
  {id: 'booking', label: 'Đặt phòng', hash: '#dat-phong'},
  {id: 'rooms', label: 'Phòng họp', hash: '#phong-hop'},
  {id: 'my-bookings', label: 'Lịch của tôi', hash: '#lich-cua-toi'},
];

const tabFromHash = () => {
  const match = TABS.find((item) => item.hash === window.location.hash);
  return match ? match.id : 'booking';
};

export default function App() {
  const [activeTab, setActiveTab] = useState(tabFromHash);
  const [roomsDate, setRoomsDate] = useState(DEFAULT_ROOMS_DATE);
  const [bookingPrefill, setBookingPrefill] = useState({
    roomId: '1',
    date: DEFAULT_BOOKING_DATE,
    version: 0,
  });

  useEffect(() => {
    const onHashChange = () => setActiveTab(tabFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (tabId) => {
    setActiveTab(tabId);
    const target = TABS.find((item) => item.id === tabId);
    if (target && window.location.hash !== target.hash) {
      window.location.hash = target.hash;
    }
  };

  const handleBookRoom = (roomId, date) => {
    setBookingPrefill((prev) => ({
      roomId: String(roomId),
      date,
      version: prev.version + 1,
    }));
    navigate('booking');
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="app-header-inner">
          <span className="brand">Đặt phòng họp</span>
          <nav className="nav-tabs" aria-label="Điều hướng chính">
            {TABS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-tab ${isActive ? 'nav-tab-active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => navigate(item.id)}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="page-container">
        {activeTab === 'booking' && <BookingForm prefill={bookingPrefill} />}
        {activeTab === 'rooms' && (
          <RoomsPage selectedDate={roomsDate} onDateChange={setRoomsDate} onBookRoom={handleBookRoom} />
        )}
        {activeTab === 'my-bookings' && <MyBookingsPage />}
      </main>
    </div>
  );
}
