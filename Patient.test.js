const Patient = require('./src/Patient');
test('that patient can register and be found', () => {
    const pat = new Patient("12345", "John Doe", 30, "555-1234");
    pat.save();
    expect(Patient.getAllPatients()).toContain(pat);
});
test('that patient can book an appointment', () => {
    const pat = new Patient("67890", "Jane", 25, "555-5678");
    pat.save();
    pat.bookAppointment("lakiki", "urgent", "10:00 AM");
    const appointments = pat.getAllAppointments();
    expect(appointments).toHaveLength(1);
    expect(appointments[0]).toEqual({
        patientCardNumber : "67890",
        patientName : "Jane",
        doctorName : "lakiki",
        reason : "urgent",
        time: "10:00 AM"

    });
});
test('that patient with no appointments returns empty list', () => {
    const pats = new Patient("11111", "No Appointments", 40, "555-0000");
    pats.save();
    const appointments = pats.getAllAppointments();
    expect(appointments).toHaveLength(0);
    expect(appointments).toEqual("No Appoointments");
});
test('that multiple patients can be registered and retrieved', () => {
    const pat1 = new Patient("22222", "Alice", 28, "555-1111");
    const pat2 = new Patient("33333", "Bob", 35, "555-2222");
    pat1.save();
    pat2.save();
    expect(Patient.getAllPatients()).toContain(pat1);
    expect(Patient.getAllPatients()).toContain(pat2);
});
test('that patient details are stored correctly', () => {
    const pat3 = new Patient("44444", "Charlie", 45, "555-3333");
    pat3.save();
    const retrieved = Patient.getPatientById("44444");
    expect(retrieved).toEqual(pat3);
});
