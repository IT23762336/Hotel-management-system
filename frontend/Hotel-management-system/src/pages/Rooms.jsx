import { useState, useEffect } from 'react';
import { ROOMS } from '../data/mockData';
import RoomCard from '../components/Home/RoomCard';
import BookingForm from '../components/Booking/BookingForm';
import Layout from '../components/Layout/Layout';
import apiClient from '../api/apiClient';
import './Rooms.css';

function Rooms() {
  const [showBooking, setShowBooking] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [rooms, setRooms] = useState(ROOMS);
  const [loading, setLoading] = useState(false);

  const mapRoomFromApi = (room) => {
    const title = room.type || (room.roomNumber ? `Room ${room.roomNumber}` : 'Room');
    return {
      id: room.id,
      title,
      image: room.images?.[0] || '/roomsH.jpg',
      price: Number(room.pricePerNight || 0),
      amenities: Array.isArray(room.amenities) ? room.amenities : [],
      description: room.type ? `${room.type} room` : 'Comfortable stay',
      capacity: room.maxGuests || 1,
      bedType: room.type || 'Standard',
      area: room.maxGuests ? `${room.maxGuests} guests` : 'N/A',
    };
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const fetchRooms = async () => {
    setLoading(true);
    try {
      const data = await apiClient.getRooms();
      setRooms(Array.isArray(data) ? data.map(mapRoomFromApi) : ROOMS);
    } catch (error) {
      console.log('Using mock data. Backend not available.');
      setRooms(ROOMS);
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (room) => {
    setSelectedRoom(room);
    setShowBooking(true);
  };

  const handleCloseBooking = () => {
    setShowBooking(false);
    setSelectedRoom(null);
  };

  return (
    <Layout>
      <div className="rooms-page">
        <div className="rooms-header">
          <h1>Our Rooms</h1>
          <p>Discover our collection of comfortable and luxurious accommodations</p>
        </div>

        <div className="rooms-container">
          {loading ? (
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <p>Loading rooms...</p>
            </div>
          ) : (
            <div className="rooms-grid-full">
              {rooms.map(room => (
                <RoomCard 
                  key={room.id} 
                  room={room} 
                  onViewDetails={handleViewDetails}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <BookingForm 
        isOpen={showBooking}
        onClose={handleCloseBooking}
        roomData={selectedRoom}
      />
    </Layout>
  );
}

export default Rooms;
