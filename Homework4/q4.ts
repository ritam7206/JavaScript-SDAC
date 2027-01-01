(() => {
    abstract class Person {
        constructor(public name: string) {}

        abstract getDetails(): string;
        abstract getRole(): string;
    }

    class Student extends Person {
        constructor(
            name: string,
            public studentId: string,
            public grade: string
        ) {
            super(name);
        }

        getDetails(): string {
            return `Name: ${this.name}, Student ID: ${this.studentId}, Grade: ${this.grade}`;
        }

        getRole(): string {
            return "Student";
        }
    }

    class Teacher extends Person {
        constructor(
            name: string,
            public employeeId: string,
            public subject: string
        ) {
            super(name);
        }

        getDetails(): string {
            return `Name: ${this.name}, Employee ID: ${this.employeeId}, Subject: ${this.subject}`;
        }

        getRole(): string {
            return "Teacher";
        }
    }

    const people: Person[] = [
        new Student("Ava Patel", "S101", "A"),
        new Teacher("Morgan Lee", "T201", "TypeScript")
    ];

    for (const person of people) {
        console.log(`${person.getRole()}: ${person.getDetails()}`);
    }
})();
