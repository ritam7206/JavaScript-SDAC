function f1(a1, a2) {
    if (a2 === 0) {
        f2();
    }
    return a1 / a2;
}

function f2() {
    throw new Error(f3());
}

function f3() {
    return "Division by zero is not allowed.";
}

try {
    console.log(f1(10, 2));
} catch (e) {
    console.log(e.message);
}

try {
    console.log(f1(10, 0));
} catch (e) {
    console.log(e.message);
}