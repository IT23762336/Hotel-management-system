package com.hms.demo.controller;

import com.hms.demo.dto.AdminStatsResponse;
import com.hms.demo.model.Booking;
import com.hms.demo.repository.BookingRepository;
import com.hms.demo.repository.RoomRepository;
import com.hms.demo.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final RoomRepository roomRepository;
    private final BookingRepository bookingRepository;
    private final UserRepository userRepository;

    @GetMapping("/stats")
    public AdminStatsResponse getStats() {
        return new AdminStatsResponse(
                roomRepository.count(),
                bookingRepository.count(),
                userRepository.count(),
                bookingRepository.countByStatus(Booking.Status.PENDING)
        );
    }
}
