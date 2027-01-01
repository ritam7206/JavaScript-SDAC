(() => {
    class Student {
        static totalStudents = 0;
        name: string;

        constructor(name: string) {
            this.name = name;
            Student.totalStudents++;
        }

        displayName(): void {
            console.log(this.name);
        }
    }

    const student = new Student("Ava");
    student.displayName();
    console.log(`Total students: ${Student.totalStudents}`);
})();
