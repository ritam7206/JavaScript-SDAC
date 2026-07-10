// Define an abstract-like base class `Institute` with a method that must be
// implemented by subclasses. JavaScript doesn't have `abstract` or `interface`
// keywords (unless using TypeScript), so we simulate them by throwing errors
// in the base implementation.

class Institute {
    constructor(name) {
        if (new.target === Institute) {
            // Allow creating subclasses only; prevent direct instantiation
        }
        this.name = name || 'Unnamed Institution';
    }

    // Subclasses should override this method
    getInstitutionType() {
        throw new Error('getInstitutionType() must be implemented by subclass');
    }

    getName() {
        return this.name;
    }
}

// Management "interface" (documented contract): classes implementing
// Management should provide `addStudent(student)` and `removeStudent(student)`.

class School extends Institute {
    constructor(name) {
        super(name);
        this.students = [];
    }

    getInstitutionType() {
        return 'School';
    }

    addStudent(student) {
        this.students.push(student);
    }

    removeStudent(student) {
        const idx = this.students.indexOf(student);
        if (idx !== -1) this.students.splice(idx, 1);
    }

    listStudents() {
        return [...this.students];
    }
}

class College extends Institute {
    constructor(name) {
        super(name);
        this.students = [];
    }

    getInstitutionType() {
        return 'College';
    }

    addStudent(student) {
        this.students.push(student);
    }

    removeStudent(student) {
        const idx = this.students.indexOf(student);
        if (idx !== -1) this.students.splice(idx, 1);
    }

    listStudents() {
        return [...this.students];
    }
}

// Real-time use case: manage different institution types polymorphically
function printInstitutionSummary(inst) {
    console.log(`${inst.getInstitutionType()}: ${inst.getName()}`);
    if (typeof inst.listStudents === 'function') {
        console.log(' Students:', inst.listStudents());
    }
}

// Example usage
const stMary = new School('St. Mary High');
stMary.addStudent('Alice');
stMary.addStudent('Bob');
stMary.removeStudent('Bob');

const centralCollege = new College('Central College');
centralCollege.addStudent('Charlie');

const institutions = [stMary, centralCollege];
institutions.forEach(printInstitutionSummary);
