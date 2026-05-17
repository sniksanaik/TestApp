package org.example.testapp.controller;

import org.example.testapp.model.Patient;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicLong;

@RestController
@RequestMapping("/api/patients")
@CrossOrigin(origins = "http://localhost:3000")
public class PatientController {

    private final List<Patient> patients = new ArrayList<>();
    private final AtomicLong counter = new AtomicLong(1);

    public PatientController() {
        Patient p1 = new Patient();
        p1.setId(counter.getAndIncrement());
        p1.setName("John Doe");
        p1.setAge(35);
        p1.setGender("Male");
        p1.setBloodGroup("O+");
        p1.setEmail("john@example.com");
        p1.setPhone("555-1234");
        p1.setDepartment("Cardiology");
        p1.setInsurance(true);
        p1.setEmergency(false);
        p1.setAdmissionDate("2025-01-10");
        patients.add(p1);

        Patient p2 = new Patient();
        p2.setId(counter.getAndIncrement());
        p2.setName("Jane Smith");
        p2.setAge(28);
        p2.setGender("Female");
        p2.setBloodGroup("A+");
        p2.setEmail("jane@example.com");
        p2.setPhone("555-5678");
        p2.setDepartment("Neurology");
        p2.setInsurance(false);
        p2.setEmergency(true);
        p2.setAdmissionDate("2025-02-15");
        patients.add(p2);
    }

    @GetMapping
    public List<Patient> getAll() { return patients; }

    @GetMapping("/{id}")
    public Patient getById(@PathVariable Long id) {
        return patients.stream().filter(p -> p.getId().equals(id)).findFirst().orElse(null);
    }

    @PostMapping
    public Patient create(@RequestBody Patient patient) {
        patient.setId(counter.getAndIncrement());
        patients.add(patient);
        return patient;
    }

    @PutMapping("/{id}")
    public Patient update(@PathVariable Long id, @RequestBody Patient updated) {
        for (int i = 0; i < patients.size(); i++) {
            if (patients.get(i).getId().equals(id)) {
                updated.setId(id);
                patients.set(i, updated);
                return updated;
            }
        }
        return null;
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        patients.removeIf(p -> p.getId().equals(id));
    }
}
