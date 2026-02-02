import './RoomCard.css';

function RoomCard({ room, onViewDetails }) {
  if (!room) {
    return null;
  }

  const {
    id,
    title,
    image,
    price,
    amenities = [],
    description
  } = room;

  // Icon mapping for amenities
  const amenityIcons = {
    wifi: '📶',
    TV: '📺',
    'A/C': '❄️',
    bed: '🛏️',
    bathroom: '🚿',
    balcony: '🏞️',
    Balcony: '🏞️',
    minibar: '🧊',
    Minibar: '🧊',
    safe: '🔒',
    phone: '☎️',
    heating: '🔥',
    Heating: '🔥',
    kitchen: '🍳',
    Kitchen: '🍳',
    WiFi: '📶',
    Bed: '🛏️'
  };

  const handleClick = () => {
    if (onViewDetails) {
      onViewDetails(room);
    }
  };

  return (
    <div className="room-card">
      <div className="room-image-wrapper">
        <img 
          src={image} 
          alt={title} 
          className="room-image"
        />
        <div className="room-price-badge">
          <span className="price">${price}</span>
          <span className="per-night">/night</span>
        </div>
      </div>

      <div className="room-content">
        <h3 className="room-title">{title}</h3>
        
        {description && (
          <p className="room-description">{description}</p>
        )}

        <div className="room-amenities">
          {amenities.length > 0 ? (
            amenities.map((amenity, index) => (
              <span 
                key={index} 
                className="amenity-tag"
                title={amenity}
              >
                {amenityIcons[amenity] || '✓'}
                <span className="amenity-text">{amenity}</span>
              </span>
            ))
          ) : (
            <span className="no-amenities">No amenities listed</span>
          )}
        </div>

        <button 
          className="view-details-btn"
          onClick={handleClick}
        >
          View Details
        </button>
      </div>
    </div>
  );
}

export default RoomCard;
