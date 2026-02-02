package com.hms.demo.service;

import com.hms.demo.dto.BookingRequest;
import com.hms.demo.model.Booking;
import com.hms.demo.model.Room;
import com.hms.demo.model.User;
import com.hms.demo.repository.BookingRepository;
import com.hms.demo.repository.RoomRepository;
import com.hms.demo.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Service
@RequiredArgsConstructor
public class BookingService {

    private final BookingRepository bookingRepository;
    private final RoomRepository roomRepository;
    private final UserRepository userRepository;

    private User getCurrentUser() {
        String email = (String) SecurityContextHolder.getContext()
                .getAuthentication()
                .getPrincipal();

        return userRepository.findByEmail(email)
                .orElseThrow(() -> new IllegalArgumentException("User not found for token email: " + email));
    }

    public Long getCurrentUserId() {
        return getCurrentUser().getId();
    }

    public Booking createBooking(BookingRequest req, Long userId) {
        validateDates(req);
        if (userId == null) {
            validateGuestInfo(req);
        }
        Room room = loadRoom(req);
        validateRoomAvailability(room, req);
        validateGuestCount(req, room);

        Booking booking = buildBooking(req, room, userId);
        return bookingRepository.save(booking);
    }

    public List<Booking> getMyBookings() {
        User currentUser = getCurrentUser();
        return bookingRepository.findByUserIdOrGuestEmail(currentUser.getId(), currentUser.getEmail());
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public Booking updateStatus(Long bookingId, Booking.Status status) {
        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new IllegalArgumentException("Booking not found: " + bookingId));

        booking.setStatus(status);
        return bookingRepository.save(booking);
    }

    public Booking cancelMyBooking(Long bookingId) {
        User currentUser = getCurrentUser();

        Booking booking = bookingRepository.findById(bookingId)
                .orElseThrow(() -> new IllegalArgumentException("Booking not found: " + bookingId));

        // ✅ Prevent cancelling someone else's booking
        Long bookingUserId = booking.getUserId();
        boolean canCancel = bookingUserId != null
                ? bookingUserId.equals(currentUser.getId())
                : booking.getGuestEmail() != null
                && booking.getGuestEmail().equalsIgnoreCase(currentUser.getEmail());
        if (!canCancel) {
            throw new IllegalArgumentException("You are not allowed to cancel this booking.");
        }

        booking.setStatus(Booking.Status.CANCELLED);
        return bookingRepository.save(booking);
    }

    private void validateDates(BookingRequest req) {
        if (req.getCheckInDate() == null || req.getCheckOutDate() == null) {
            throw new IllegalArgumentException("Check-in and check-out dates are required.");
        }
        if (!req.getCheckOutDate().isAfter(req.getCheckInDate())) {
            throw new IllegalArgumentException("Check-out date must be after check-in date.");
        }
    }

    private void validateGuestInfo(BookingRequest req) {
        if (req.getGuestName() == null || req.getGuestName().isBlank()
                || req.getGuestEmail() == null || req.getGuestEmail().isBlank()
                || req.getGuestPhone() == null || req.getGuestPhone().isBlank()) {
            throw new IllegalArgumentException("Guest name, email, and phone are required.");
        }
        if (req.getGuestCount() == null || req.getGuestCount() <= 0) {
            throw new IllegalArgumentException("Guest count must be at least 1.");
        }
    }

    private Room loadRoom(BookingRequest req) {
        if (req.getRoomId() == null) {
            throw new IllegalArgumentException("Room is required.");
        }
        Room room = roomRepository.findById(req.getRoomId())
                .orElseThrow(() -> new IllegalArgumentException("Room not found: " + req.getRoomId()));
        if (!room.isAvailable()) {
            throw new IllegalArgumentException("Room is not available (maintenance/unavailable).");
        }
        return room;
    }

    private void validateRoomAvailability(Room room, BookingRequest req) {
        // ✅ Prevent double booking
        List<Booking> conflicts = bookingRepository.findConflictingBookings(
                room.getId(),
                req.getCheckInDate(),
                req.getCheckOutDate()
        );

        if (!conflicts.isEmpty()) {
            throw new IllegalArgumentException("Room is already booked for the selected dates.");
        }
    }

    private void validateGuestCount(BookingRequest req, Room room) {
        Integer guestCount = req.getGuestCount();
        Integer maxGuests = room.getMaxGuests();
        if (guestCount != null && guestCount <= 0) {
            throw new IllegalArgumentException("Guest count must be at least 1.");
        }
        if (guestCount != null && maxGuests != null && guestCount > maxGuests) {
            throw new IllegalArgumentException("Guest count exceeds room capacity.");
        }
    }

    private Booking buildBooking(BookingRequest req, Room room, Long userId) {
        long nights = ChronoUnit.DAYS.between(req.getCheckInDate(), req.getCheckOutDate());
        BigDecimal total = room.getPricePerNight().multiply(BigDecimal.valueOf(nights));

        return Booking.builder()
                .userId(userId)
                .roomId(room.getId())
                .guestName(req.getGuestName())
                .guestEmail(req.getGuestEmail())
                .guestPhone(req.getGuestPhone())
                .guestCount(req.getGuestCount() == null ? 1 : req.getGuestCount())
                .checkInDate(req.getCheckInDate())
                .checkOutDate(req.getCheckOutDate())
                .totalPrice(total)
                .status(Booking.Status.PENDING)
                .build();
    }
}
