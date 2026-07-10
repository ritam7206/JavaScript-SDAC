// Demonstrate an example for Promise.

patientStatus = ['UNDER DISCHARGE','RELEASED','ICU','OPERATION','ADMITTED','CHECKUP']

patientDB = [
    {
    patientID : 2133,
    patientName : 'Sita Madawal',
    patientAge : 26,
    assignedDoctor : 'Dr. Ramesh Mathur',
    patientDisease : 'Hand & Leg Facture',
    status : patientStatus[0],
    Bill: 6179,
    Balance: 0
},
{
    patientID : 2134,
    patientName : 'Siya Shah',
    patientAge : 12,
    assignedDoctor : 'Dr. kamlesh Thakur',
    patientDisease : 'Typhoid',
    status : patientStatus[4],
    Bill: 3256,
    Balance: 3256
},
{
    patientID : 2135,
    patientName : 'Rita Shrama',
    patientAge : 34,
    assignedDoctor : 'Dr. Kiran Bedi',
    patientDisease : 'Baby Delivery',
    status : patientStatus[3],
    Bill: 50000,
    Balance: 20000
},
{
    patientID : 2136,
    patientName : 'Gita Singh',
    patientAge : 24,
    assignedDoctor : 'Dr. Damodar Patel & Dr. Siya Roy',
    patientDisease : 'Brain Clothing, Heavy Blood Loss - Accident Case',
    status : patientStatus[2],
    Bill: 500000,
    Balance: 300000
},
{
    patientID : 2137,
    patientName : 'Sitram Baldev Singh',
    patientAge : 38,
    assignedDoctor : 'Dr. Devraj Mathur',
    patientDisease : 'Food Poisining',
    status : patientStatus[0],
    Bill: 1699,
    Balance: 0
}]

// a. Demonstrate an example of Async and await.

async function patientCheckout(patientID) {
    try {
        const patient = patientDB.find(p => p.patientID === patientID);

        if (!patient) {
            const message = 'Patient Details not found in Database..';
            if (typeof prompt === 'function') {
                prompt(message);
            } else {
                console.log(message);
            }
            return null;
        }

        if (patient.status == 'UNDER DISCHARGE') {
            patient.status = 'RELEASED';
        }

        return patient;
    } catch (error) {
        console.error("Error in patientCheckout function: ", error);
        return null;
    }
}

async function run() {
    try {
        const patient1 = await patientCheckout(2137);
        if (patient1) {
            console.log(patient1);
        }
    } catch (error) {
        console.error("Error in patientCheckout function: ", error);
    }
}

run();

// b. Then catch

function patientBillPayment(patientID,paymentAmount) {
    return new Promise((resolve, reject) => {
        const patient = patientDB.find(p => p.patientID === patientID);

        if (!patient) {
            reject('\nPatient Details not found in Database..');
            return;
        }

        if (paymentAmount <= 0) {
            reject('\nPayment amount must be greater than 0.');
            return;
        }

        if (patient.Balance == 0) {
            reject(`\nNo outstanding balance for patient ${patient.patientName}.`);
            return;
        }

        if (paymentAmount > patient.Balance) {
            reject(`\nOut Of Service. Payment of ${paymentAmount} is not accepted. Patient ${patient.patientName} has a balance of ${patient.Balance}.`);
            return;
        }

        if (paymentAmount == patient.Balance) {
            patient.Balance = 0;
            resolve(`\nPayment of ${paymentAmount} is successful. Patient ${patient.patientName} has no balance left.`);
        } else {
            patient.Balance -= paymentAmount;
            resolve(`\nPayment of ${paymentAmount} is successful. Patient ${patient.patientName} still has a balance of ${patient.Balance}.`);
        }
    });
}

patientBillPayment(2135, 100000).then((message) => {
    console.log(message);
}).catch((error) => {
    console.error(error);
});