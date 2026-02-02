package com.hms.demo.dto;

public record AdminStatsResponse(
        long totalRooms,
        long totalBookings,
        long totalUsers,
        long pendingBookings
) {
}
