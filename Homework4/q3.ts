class Course {
    constructor(
        public courseName: string,
        public courseCode: string,
        public instructor: string
    ) {}
}

const course = new Course("TypeScript Basics", "TS101", "Morgan Lee");
console.log(course);
