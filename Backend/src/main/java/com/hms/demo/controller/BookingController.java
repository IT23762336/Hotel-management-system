package com.hms.demo.controller;

import com.hms.demo.dto.BookingRequest;
import com.hms.demo.model.Booking;
import com.hms.demo.service.BookingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173")
public class BookingController {

    private final BookingService bookingService;

    // ✅ GUEST: create booking for current user (token)
    @PostMapping
    public ResponseEntity<Booking> createBooking(@RequestBody BookingRequest req) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        Long userId = null;
        if (authentication != null
                && authentication.isAuthenticated()
                && !"anonymousUser".equals(authentication.getPrincipal())) {
            userId = bookingService.getCurrentUserId();
        }
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(bookingService.createBooking(req, userId));
    }

    // ✅ GUEST: get my bookings (secure)
    @GetMapping("/me")
    public ResponseEntity<List<Booking>> myBookings() {
        return ResponseEntity.ok(bookingService.getMyBookings());
    }

    // 🔒 ADMIN/STAFF: get all bookings
    @GetMapping("/admin")
    public ResponseEntity<List<Booking>> getAllBookings() {
        return ResponseEntity.ok(bookingService.getAllBookings());
    }

    // 🔒 ADMIN/STAFF: update booking status
    @PatchMapping("/{bookingId}/status")
    public ResponseEntity<Booking> updateStatus(
            @PathVariable Long bookingId,
            @RequestParam Booking.Status status
    ) {
        return ResponseEntity.ok(bookingService.updateStatus(bookingId, status));
    }

    // ✅ GUEST: cancel my booking (secure)
    @PatchMapping("/{bookingId}/cancel")
    public ResponseEntity<Booking> cancelBooking(@PathVariable Long bookingId) {
        return ResponseEntity.ok(bookingService.cancelMyBooking(bookingId));
    }
}
