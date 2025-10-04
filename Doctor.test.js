const Doctor = require('./src/Doctor')
test('that doctor can register and be found', () => {
    const doc = new Doctor("LAKIKI", "Neoro Surgeon");
    doc.save();
    expect(Doctor.getAllDoctors()).toContain(doc);
});
test('that doctor availability can be checked', () => {
    const doc = new Doctor("Dr.LAKIKI", "Neuro Surgeon", true, "10am-4pm");
    doc.save();
    expect(Doctor.isDoctorAvailable("Dr.LAKIKI")).toBe(true);
    expect(Doctor.getDoctorAvailableTime("Dr.LAKIKI")).toBe("10am-4pm");
});
test('that non-existent doctor returns false for availability', () => {
    expect(Doctor.isDoctorAvailable("Dr. No Exist")).toBe(false);
    expect(Doctor.getDoctorAvailableTime("Dr. No Exist")).toBeNull();
}); 
test('that all doctors can be retrieved', () => {
    const doc1 = new Doctor("Dr. A", "madmentology");
    const doc2 = new Doctor("Dr. B", "Dermatology");
    doc1.save();
    doc2.save();
    const allDoctors = Doctor.getAllDoctors();
    expect(allDoctors).toContain(doc1);
    expect(allDoctors).toContain(doc2);
});
test('that i can add doctor with available time', () => {
    const doc = new Doctor("Dr. Al", "malakai", true, "8am-2pm");
    doc.save();
    expect(Doctor.getDoctorAvailableTime("Dr. Al")).toBe("8am-2pm");
});
test('that i can add doctor without available time return false', () => {
    const doc = new Doctor("Dr. Bob", "General Medicine", false);
    doc.save();
    expect(Doctor.getDoctorAvailableTime("Dr. Bob")).toBeNull();
    expect(Doctor.isDoctorAvailable("Dr. Bob")).toBe(false);
});

