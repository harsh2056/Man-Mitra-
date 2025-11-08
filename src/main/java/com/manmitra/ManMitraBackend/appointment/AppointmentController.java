package com.manmitra.ManMitraBackend.appointment;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping(path = "api/v1/appointment")
public class AppointmentController {

    @Autowired
    private AppointmentService appointmentService;

    @PostMapping("/book")
    public ResponseEntity<Appointment> bookAppointment(@RequestBody Appointment appointment) {
        Appointment savedAppointment = appointmentService.bookNewAppointment(appointment);
        return ResponseEntity.ok(savedAppointment);
    }

    @GetMapping("/pending")
    public ResponseEntity<List<Appointment>> getPendingAppointments() {
        List<Appointment> pendingList = appointmentService.getAllPendingAppointments();
        return ResponseEntity.ok(pendingList);
    }

    @PostMapping("/confirm/{id}")
    public ResponseEntity<Appointment> confirmAppointment(@PathVariable("id") Integer id) {
        try {
            Appointment confirmedApp = appointmentService.confirmAppointment(id);
            return ResponseEntity.ok(confirmedApp);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PostMapping("/reschedule/{id}")
    public ResponseEntity<Appointment> rescheduleAppointment(@PathVariable("id") Integer id) {
        try {
            Appointment rescheduledApp = appointmentService.rescheduleAppointment(id);
            return ResponseEntity.ok(rescheduledApp);
        } catch (Exception e) {
            return ResponseEntity.badRequest().build();
        }
    }
}