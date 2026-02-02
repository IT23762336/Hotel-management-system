package com.hms.demo.dto;

import lombok.Data;

import java.time.LocalDate;

@Data
public class BookingRequest {

    private Long roomId;
    private LocalDate checkInDate;
    private LocalDate checkOutDate;
    private Integer guestCount;
    private String guestName;
    private String guestEmail;
    private String guestPhone;
}
