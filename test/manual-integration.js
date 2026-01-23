const { v4: uuidv4 } = require('uuid');
const { Client, ClientConfig, Transaction, AFTransaction } = require('../src/index');

const config = new ClientConfig('https://dev-taf.baraiq.io', '');
const client = new Client(config);

async function validateTransactionByAML(afTransaction) {
    let resolution ;
    try {
        resolution = await client.validateTransactionByAML(afTransaction);
    } catch (e) {
        console.log('Failed to validate transaction by AML:', e);
        throw e;
    }

    console.log("Validation resolution by AML:", resolution);
}

async function main() {
    const now = new Date();
    const transaction = new Transaction({
        id: uuidv4(),
        source_user_id: uuidv4(),
        source_identifier: "000000000001",
        source_fullname: "John Smith",
        source_card_number: "3300000000000000",
        source_account: "KZ00100000000000000",
        target_user_id: uuidv4(),
        target_identifier: "000000000002",
        target_fullname: "Ken Doroty",
        target_card_number: "",
        target_account: "",
        merchant_id: uuidv4(),
        merchant_terminal_id: uuidv4(),
        merchant_mcc_code: "5146",
        date: now.toISOString(),
        time: now.toLocaleTimeString('en-GB'),
        amount: "50000",
        currency: "KZT",
        payment_mode: "Online",
        transaction_type: "P2P",
        transaction_country: "",
        transaction_city: "Almaty",
        transaction_channel: "Mobile",
        transaction_rrn: uuidv4(),
        transaction_status: "3DS",
        card_type: "debit",
        device_id: uuidv4()
    });
    const afTransaction = new AFTransaction({
        transaction: transaction,
        af_id: uuidv4(),
        af_datetime: now.toISOString(),
        af_add_date: now.toISOString(),
    })

    await validateTransactionByAML(afTransaction)
}

main();
