//Show an Example of Error Propagation. 

function divide(a, b) {
     try {
if (b != 0) {
    console.log(`${a} / ${b} = ${a/b}`);
} else {
    throw new Error(handler());
}
 }
     catch(error){
        console.log(error.message);
     }
    }

 function handler() {
    try {
    throw new Error("Division By Zero..");
    } catch (error) {
        console.log(error.message);
    }
}

try {
    divide(1,0)
} catch (error) {
    console.log(error.message);
}