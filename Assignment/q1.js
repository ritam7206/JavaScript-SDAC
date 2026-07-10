//Create a User Defined exception
class CustomError extends Error {
    constructor(message) {
        super(message);
        this.name = "CustomError";
    }  
}
num1 = 10;
num2 = 0;

try {
    if(num2 === 0) {
throw new CustomError("This is a custom error message for division by zero.");
    }
    else {
        let result = num1 / num2;
        console.log("Result: " + result);
    }
} catch (error) {
    console.log(error.message);
}