const Admin = require('./src/Admin');

test('that admin can register and be found', () => {
    const admin = new Admin("admin1", "securepassword");
    admin.save();
    expect(Admin.getAllStaff()).toContain(admin);
});
test('that staff can be retrieved by ID', () => {
    const staff = new Admin("staff1", "Ali", "Cardiology", "Cardiologist");
    staff.save();
    const retrievedStaff = Admin.getStaffById("staff1");
    expect(retrievedStaff).toBe(staff);
});
test('that retrieving non-existent staff by ID returns null', () => {
    const retrievedStaff = Admin.getStaffById("nonexistent");
    expect(retrievedStaff).toBeNull();
});
test('that staff can be filtered by division', () => {
    const staff1 = new Admin("staff2", "Bob", "Neurology", "Neurologist");
    const staff2 = new Admin("staff3", "Charlie", "Cardiology", "Cardiologist");
    staff1.save();
    staff2.save();
    const cardiologyStaff = Admin.getStaffByDivision("Cardiology");
    expect(cardiologyStaff).toContain(staff2);
    expect(cardiologyStaff).not.toContain(staff1);
});
test('that staff can be filtered by specialization', () => {
    const staff1 = new Admin("staff4", "David", "Orthopedics", "Orthopedic Surgeon");
    const staff2 = new Admin("staff5", "Eve", "Orthopedics", "Physical Therapist");
    staff1.save();
    staff2.save();
    const orthopedicStaff = Admin.getStaffBySpecialization("Orthopedic Surgeon");
    expect(orthopedicStaff).toContain(staff1);
    expect(orthopedicStaff).not.toContain(staff2);
});