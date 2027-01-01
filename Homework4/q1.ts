(() => {
    class Student {
        constructor(
            public name: string,
            public studentId: string,
            public grade: string,
            public address: string
        ) {}

        displayInfo(): void {
            console.log(
                `Name: ${this.name}\nStudent ID: ${this.studentId}\nGrade: ${this.grade}\nAddress: ${this.address}`
            );
        }
    }

    const student = new Student("Ava Patel", "S101", "A", "12 Main Street");
    student.displayInfo();
})();
