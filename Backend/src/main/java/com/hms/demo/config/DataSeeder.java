package com.hms.demo.config;

import com.hms.demo.model.Room;
import com.hms.demo.model.User;
import com.hms.demo.repository.RoomRepository;
import com.hms.demo.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {

    private final RoomRepository roomRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        seedAdminUser();
        seedRooms();
    }

    private void seedAdminUser() {
        String adminEmail = "admin@hms.com";
        if (userRepository.existsByEmail(adminEmail)) {
            return;
        }

        User admin = User.builder()
                .name("System Admin")
                .email(adminEmail)
                .phone("0000000000")
                .password(passwordEncoder.encode("Admin@123"))
                .role(User.Role.ADMIN)
                .build();

        userRepository.save(admin);
    }

    private void seedRooms() {
        List<Room> rooms = List.of(
                buildRoom(
                        "A-101",
                        "Deluxe Room",
                        "150.00",
                        2,
                        List.of("https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=600&fit=crop"),
                        List.of("WiFi", "TV", "A/C", "Balcony")
                ),
                buildRoom(
                        "B-201",
                        "Premium Suite",
                        "250.00",
                        4,
                        List.of("https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&h=600&fit=crop"),
                        List.of("WiFi", "TV", "A/C", "Balcony", "Minibar")
                ),
                buildRoom(
                        "C-102",
                        "Standard Room",
                        "100.00",
                        2,
                        List.of("https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop"),
                        List.of("WiFi", "A/C", "Bed")
                ),
                buildRoom(
                        "D-301",
                        "Family Room",
                        "280.00",
                        5,
                        List.of("/famroom.jpg"),
                        List.of("WiFi", "TV", "A/C", "Balcony", "Kitchen")
                ),
                buildRoom(
                        "E-110",
                        "Economy Room",
                        "80.00",
                        1,
                        List.of("/economyroom.jpg"),
                        List.of("WiFi", "Bed")
                ),
                buildRoom(
                        "F-210",
                        "Couple's Retreat",
                        "200.00",
                        2,
                        List.of("/Couple's%20Retreat.jpg"),
                        List.of("WiFi", "TV", "A/C", "Balcony", "Heating")
                )
        );

        for (Room room : rooms) {
            if (!roomRepository.existsByRoomNumber(room.getRoomNumber())) {
                roomRepository.save(room);
            }
        }
    }

    private Room buildRoom(
            String roomNumber,
            String type,
            String price,
            int maxGuests,
            List<String> images,
            List<String> amenities
    ) {
        Room room = new Room();
        room.setRoomNumber(roomNumber);
        room.setType(type);
        room.setPricePerNight(new BigDecimal(price));
        room.setMaxGuests(maxGuests);
        room.setAvailable(true);
        room.setImages(images);
        room.setAmenities(amenities);
        return room;
    }
}
