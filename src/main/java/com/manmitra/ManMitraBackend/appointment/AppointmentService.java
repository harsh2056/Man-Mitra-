package com.manmitra.ManMitraBackend.appointment;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class AppointmentService {

    @Autowired
    private AppointmentRepository appointmentRepository;

    public Appointment bookNewAppointment(Appointment appointmentDetails) {
        
        appointmentDetails.setStatus("Pending");
        return appointmentRepository.save(appointmentDetails);
    }

    public List<Appointment> getAllPendingAppointments() {
        return appointmentRepository.findAllByStatus("Pending");
    }

    private Appointment findAppointmentById(Integer appointmentId) {
        return appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new IllegalStateException("Appointment not found with id: " + appointmentId));
    }

    public Appointment confirmAppointment(Integer appointmentId) {
        Appointment app = findAppointmentById(appointmentId);
        app.setStatus("Confirmed");
        return appointmentRepository.save(app);
    }

    public Appointment rescheduleAppointment(Integer appointmentId) {
        Appointment app = findAppointmentById(appointmentId);
        app.setStatus("Rescheduled");
        return appointmentRepository.save(app);
    }
}