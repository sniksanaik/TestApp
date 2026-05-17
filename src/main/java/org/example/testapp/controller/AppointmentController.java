package org.example.testapp.controller;

import org.example.testapp.model.Appointment;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicLong;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = "http://localhost:3000")
public class AppointmentController {

    private final List<Appointment> appointments = new ArrayList<>();
    private final AtomicLong counter = new AtomicLong(1);

    public AppointmentController() {
        Appointment a1 = new Appointment();
        a1.setId(counter.getAndIncrement());
        a1.setPatientName("John Doe");
        a1.setDoctorName("Dr. Adams");
        a1.setDepartment("Cardiology");
        a1.setDate("2025-07-20");
        a1.setTime("10:00");
        a1.setType("Consultation");
        a1.setStatus("Scheduled");
        appointments.add(a1);
    }

    @GetMapping
    public List<Appointment> getAll() { return appointments; }

    @PostMapping
    public Appointment create(@RequestBody Appointment appointment) {
        appointment.setId(counter.getAndIncrement());
        appointments.add(appointment);
        return appointment;
    }

    @PutMapping("/{id}")
    public Appointment update(@PathVariable Long id, @RequestBody Appointment updated) {
        for (int i = 0; i < appointments.size(); i++) {
            if (appointments.get(i).getId().equals(id)) {
                updated.setId(id);
                appointments.set(i, updated);
                return updated;
            }
        }
        return null;
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        appointments.removeIf(a -> a.getId().equals(id));
    }
}
