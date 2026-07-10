// Create an interface Attendance with a method markAttendance().
// JavaScript doesn't have interfaces; we document the contract and implement it in `Student`.

// `Student` implements the Attendance contract:
// - `markAttendance(date?)` marks attendance for a given date (defaults to today)
// - `getAttendance()` returns an array of marked dates (YYYY-MM-DD)
// - `hasAttended(date)` checks if attendance exists for the date

class Student {
    constructor(name) {
        this.name = name || 'Unknown';
        this._attendance = new Set(); // store ISO date strings (YYYY-MM-DD)
    }

    markAttendance(date = new Date()) {
        const d = new Date(date);
        if (Number.isNaN(d)) throw new TypeError('Invalid date');
        const day = d.toISOString().slice(0, 10);
        this._attendance.add(day);
    }

    getAttendance() {
        return Array.from(this._attendance).sort();
    }

    hasAttended(date) {
        const d = new Date(date);
        if (Number.isNaN(d)) return false;
        return this._attendance.has(d.toISOString().slice(0, 10));
    }
}

// Example usage
const s1 = new Student('Ravi');
s1.markAttendance(); // today
s1.markAttendance('2026-07-09');
console.log(s1.name, s1.getAttendance(), 'hasAttended today?', s1.hasAttended(new Date()));