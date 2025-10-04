const HealthLineApp = require('./src/HealthLineApp');

describe('HealthLineApp', () => {
    

test('placeholder test', () => {
    expect(true).toBe(true);
});
test('that doctor list is empty at start', () => {
    expect(HealthLineApp.doctors).toEqual([]);
});
test('that patient list is empty at start', () => {
    expect(HealthLineApp.patients).toEqual([]);
});

test('that appointment list is empty at start', () => {
    expect(HealthLineApp.appointments).toEqual([]);
});

});

