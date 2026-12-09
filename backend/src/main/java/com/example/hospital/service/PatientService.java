package com.example.hospital.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.hospital.entity.Patient;
import com.example.hospital.repository.PatientRepository;

@Service
@Transactional
public class PatientService {

    private final PatientRepository patientRepository;

    public PatientService(PatientRepository patientRepository) {
        this.patientRepository = patientRepository;
    }

    public List<Patient> getAllPatients() {
        return patientRepository.findAll();
    }

    public Patient getPatientById(Long id) {
        return patientRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Patient not found with ID: " + id));
    }

    public Patient createPatient(Patient patient) {
        if (patientRepository.existsByPhone(patient.getPhone())) {
            throw new IllegalArgumentException("A patient with this phone number already exists.");
        }
        patient.setId(null);
        return patientRepository.save(patient);
    }

    public Patient updatePatient(Long id, Patient updatedPatient) {
        Patient existing = getPatientById(id);

        if (!existing.getPhone().equals(updatedPatient.getPhone())
                && patientRepository.existsByPhone(updatedPatient.getPhone())) {
            throw new IllegalArgumentException("Another patient already uses this phone number.");
        }

        existing.setFullName(updatedPatient.getFullName());
        existing.setDateOfBirth(updatedPatient.getDateOfBirth());
        existing.setGender(updatedPatient.getGender());
        existing.setPhone(updatedPatient.getPhone());
        existing.setEmail(updatedPatient.getEmail());
        existing.setAddress(updatedPatient.getAddress());
        existing.setBloodGroup(updatedPatient.getBloodGroup());
        existing.setAllergies(updatedPatient.getAllergies());

        return patientRepository.save(existing);
    }

    public void deletePatient(Long id) {
        Patient existing = getPatientById(id);
        patientRepository.delete(existing);
    }
}
