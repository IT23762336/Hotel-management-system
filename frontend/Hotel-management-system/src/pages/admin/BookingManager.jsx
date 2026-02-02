import { useState, useEffect } from 'react';
import AdminLayout from '../../components/Admin/AdminLayout';
import apiClient from '../../api/apiClient';
import './BookingManager.css';

function BookingManager() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mockBookings] = useState([
    {
      id: 1,
      userId: 1,
      roomId: 101,
      checkInDate: '2026-01-25',
      checkOutDate: '2026-01-28',
      status: 'PENDING',
      totalPrice: 450
    },
    {
      id: 2,
      userId: 2,
      roomId: 202,
      checkInDate: '2026-01-26',
      checkOutDate: '2026-02-02',
      status: 'PENDING',
      totalPrice: 1750
    },
    {
      id: 3,
      userId: 3,
      roomId: 303,
      checkInDate: '2026-02-01',
      checkOutDate: '2026-02-05',
      status: 'PENDING',
      totalPrice: 1120
    },
    {
      id: 4,
      userId: 4,
      roomId: 404,
      checkInDate: '2026-01-30',
      checkOutDate: '2026-02-01',
      status: 'PENDING',
      totalPrice: 400
    },
    {
      id: 5,
      userId: 5,
      roomId: 505,
      checkInDate: '2026-02-05',
      checkOutDate: '2026-02-07',
      status: 'CONFIRMED',
      totalPrice: 200
    },
    {
      id: 6,
      userId: 6,
      roomId: 606,
      checkInDate: '2026-01-29',
      checkOutDate: '2026-02-03',
      status: 'CONFIRMED',
      totalPrice: 400
    }
  ]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const data = await apiClient.getBookings();
      setBookings(data);
    } catch (error) {
      console.log('Using mock data. Backend not available.');
      setBookings(mockBookings);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      await apiClient.updateBookingStatus(id, 'CONFIRMED');
      setBookings(bookings.map(booking =>
        booking.id === id ? { ...booking, status: 'CONFIRMED' } : booking
      ));
    } catch (error) {
      setBookings(bookings.map(booking =>
        booking.id === id ? { ...booking, status: 'CONFIRMED' } : booking
      ));
    }
  };

  const handleReject = async (id) => {
    try {
      await apiClient.updateBookingStatus(id, 'CANCELLED');
      setBookings(bookings.map(booking =>
        booking.id === id ? { ...booking, status: 'CANCELLED' } : booking
      ));
    } catch (error) {
      setBookings(bookings.map(booking =>
        booking.id === id ? { ...booking, status: 'CANCELLED' } : booking
      ));
    }
  };

  const pendingBookings = bookings.filter(b => b.status === 'PENDING');
  const approvedBookings = bookings.filter(b => b.status === 'CONFIRMED');
  const rejectedBookings = bookings.filter(b => b.status === 'CANCELLED');

  const formatDate = (dateString) => {
    if (!dateString) {
      return '-';
    }
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatGuestName = (booking) => {
    if (booking.guestName) {
      return booking.guestName;
    }
    if (booking.userId) {
      return `User #${booking.userId}`;
    }
    return '-';
  };

  return (
    <AdminLayout currentPage="bookings">
      <div className="booking-manager-page">
        <div className="page-header">
          <h1>Bookings Manager</h1>
          <p>Manage and review all guest bookings</p>
        </div>

        <div className="booking-stats">
          <div className="booking-stat">
            <span className="stat-number">{pendingBookings.length}</span>
            <span className="stat-label">Pending</span>
          </div>
          <div className="booking-stat approved">
            <span className="stat-number">{approvedBookings.length}</span>
            <span className="stat-label">Confirmed</span>
          </div>
          <div className="booking-stat rejected">
            <span className="stat-number">{rejectedBookings.length}</span>
            <span className="stat-label">Cancelled</span>
          </div>
        </div>

        <div className="bookings-section">
          <h2>Pending Bookings ({pendingBookings.length})</h2>
          <div className="table-wrapper">
            <table className="bookings-table">
              <thead>
                <tr>
                  <th>Guest</th>
                  <th>Email</th>
                  <th>Room ID</th>
                  <th>Check-in</th>
                  <th>Check-out</th>
                  <th>Total</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {pendingBookings.length > 0 ? (
                  pendingBookings.map(booking => (
                    <tr key={booking.id}>
                      <td>{formatGuestName(booking)}</td>
                      <td>{booking.guestEmail ?? '-'}</td>
                      <td>{booking.roomId ?? '-'}</td>
                      <td>{formatDate(booking.checkInDate)}</td>
                      <td>{formatDate(booking.checkOutDate)}</td>
                      <td className="price-cell">
                        Rs. {Number(booking.totalPrice || 0).toLocaleString()}
                      </td>
                      <td className="action-cell">
                        <button
                          className="btn-approve"
                          onClick={() => handleApprove(booking.id)}
                          title="Confirm booking"
                        >
                          ✓ Confirm
                        </button>
                        <button
                          className="btn-reject"
                          onClick={() => handleReject(booking.id)}
                          title="Cancel booking"
                        >
                          ✕ Cancel
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="empty-state">No pending bookings</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bookings-section">
          <h2>Confirmed Bookings ({approvedBookings.length})</h2>
          <div className="table-wrapper">
            <table className="bookings-table approved-table">
              <thead>
                <tr>
                  <th>Guest</th>
                  <th>Email</th>
                  <th>Room ID</th>
                  <th>Check-in</th>
                  <th>Check-out</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {approvedBookings.length > 0 ? (
                  approvedBookings.map(booking => (
                    <tr key={booking.id}>
                      <td>{formatGuestName(booking)}</td>
                      <td>{booking.guestEmail ?? '-'}</td>
                      <td>{booking.roomId ?? '-'}</td>
                      <td>{formatDate(booking.checkInDate)}</td>
                      <td>{formatDate(booking.checkOutDate)}</td>
                      <td className="price-cell">
                        Rs. {Number(booking.totalPrice || 0).toLocaleString()}
                      </td>
                      <td>
                        <span className="status-badge approved">Confirmed</span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="empty-state">No confirmed bookings</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

export default BookingManager;
