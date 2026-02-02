package com.hms.demo.service;

import com.hms.demo.model.Room;
import com.hms.demo.repository.RoomRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RoomService {

    private final RoomRepository roomRepository;

    public Room createRoom(Room room) {
        return roomRepository.save(room);
    }

    public Room updateRoom(Long id, Room updated) {
        Room existing = roomRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Room not found: " + id));

        existing.setRoomNumber(updated.getRoomNumber());
        existing.setType(updated.getType());
        existing.setPricePerNight(updated.getPricePerNight());
        existing.setMaxGuests(updated.getMaxGuests());
        existing.setAvailable(updated.isAvailable());
        existing.setImages(updated.getImages());
        existing.setAmenities(updated.getAmenities());

        return roomRepository.save(existing);
    }

    public void deleteRoom(Long id) {
        if (!roomRepository.existsById(id)) {
            throw new IllegalArgumentException("Room not found: " + id);
        }
        roomRepository.deleteById(id);
    }

    public Room getRoomById(Long id) {
        return roomRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Room not found: " + id));
    }

    public List<Room> getAllRooms() {
        return roomRepository.findAll();
    }

    public List<Room> getAvailableRooms() {
        return roomRepository.findByIsAvailableTrue();
    }
}
