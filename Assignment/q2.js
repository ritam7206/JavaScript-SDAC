//Show example of Throw

function divide(a, b) {
     try {
if (b != 0) {
    console.log(`${a} / ${b} = ${a/b}`);
} else {
    throw new Error("Division By Zero..");
}
 }
     catch(error){
        console.log(error.message);
     }
    }

try {
    divide(12,0)
} catch (error) {
    console.log(error.message);
}