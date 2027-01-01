(() => {
    interface Attendance {
        markAttendance(): void;
    }

    class Student implements Attendance {
        private present = false;

        constructor(
            public name: string,
            public studentId: string
        ) {}

        markAttendance(): void {
            this.present = true;
        }

        getAttendanceStatus(): string {
            return this.present ? "Present" : "Absent";
        }
    }

    const student = new Student("Ava Patel", "S101");
    student.markAttendance();
    console.log(`${student.name}: ${student.getAttendanceStatus()}`);
})();
