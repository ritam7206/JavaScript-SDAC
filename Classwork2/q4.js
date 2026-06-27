async function validateVoteAge(age) {
    if (age >= 18) {
        return "You are eligible to vote.";
    }
    throw "You are not eligible to vote.";
}

async function run() {
    try {
        const message = await validateVoteAge(17);
        console.log(message);
    } catch (error) {
        console.log(error);
    }
}

run();