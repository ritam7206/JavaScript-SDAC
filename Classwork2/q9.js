class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
    }
}

function validateAge(age) {
    if (age < 18) {
        throw new ValidationError("Age must be at least 18.");
    }
    return "Age is valid.";
}

try {
    console.log(validateAge(16));
} catch (error) {
    if (error instanceof ValidationError) {
        console.log("Custom error:", error.message);
    } else {
        console.log("Other error:", error.message);
    }
}

console.log(validateAge(21));