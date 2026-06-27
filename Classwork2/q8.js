function runTask(task) {
    try {
        console.log(`Start ${task}`);
        if (!task) throw new Error("No task provided");
        console.log(`${task} done`);
    } catch (err) {
        console.log("Error:", err.message);
    } finally {
        console.log("Cleanup complete");
    }
}

runTask("Backup");
runTask(""); 
