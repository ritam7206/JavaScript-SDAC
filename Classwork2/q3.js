function payment(status)   {
    return new Promise((resolve, reject) => {
        if (status) {
            resolve("Payment Successfully!");
        } else {
            reject("Payment Failed");
        }
    });
}
payment(true).then((r) => {
    console.log(r);
}).catch((error) => {
    console.log(error);
})