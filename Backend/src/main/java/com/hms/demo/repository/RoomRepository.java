package com.hms.demo.repository;

import com.hms.demo.model.Room;
import org.springframework.data.jpa.repository.JpaRepository;

import java.math.BigDecimal;
import java.util.List;

public interface RoomRepository extends JpaRepository<Room, Long> {

    List<Room> findByIsAvailableTrue();

    List<Room> findByPricePerNightLessThanEqual(BigDecimal price);

    boolean existsByRoomNumber(String roomNumber);
}
