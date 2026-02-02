package com.hms.demo.repository;

import com.hms.demo.model.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDate;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    List<Booking> findByUserIdOrGuestEmail(Long userId, String guestEmail);

    List<Booking> findByRoomId(Long roomId);

    long countByStatus(Booking.Status status);

    // 🔥 MOST IMPORTANT QUERY (Prevent double booking)
    @Query("""
        select b from Booking b
        where b.roomId = ?1
          and b.status <> 'CANCELLED'
          and b.checkInDate < ?3
          and b.checkOutDate > ?2
    """)
    List<Booking> findConflictingBookings(
            Long roomId,
            LocalDate checkInDate,
            LocalDate checkOutDate
    );
}
