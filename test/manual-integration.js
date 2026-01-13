const { Client, ClientConfig, Transaction } = require('../src/index');

async function main() {
    const config = new ClientConfig('https://dev-taf.baraiq.io', '123');
    const client = new Client(config);

    const transaction = new Transaction({
        id: 'tx-123',
        amount: '100.00',
        currency: 'USD',
        source_user_id: 'user-1',
        target_user_id: 'user-2'
    });

    console.log('Testing Sync Validation...');
    try {
        const syncRes = await client.validateTransactionSync(transaction);
        console.log('Sync Result:', syncRes);
    } catch (error) {
        console.error('Sync Validation Failed:', error);
    }

    console.log('\nTesting Async Validation...');
    try {
        const asyncRes = await client.validateTransactionAsync(transaction);
        console.log('Async Result:', asyncRes);
    } catch (error) {
        console.error('Async Validation Failed:', error);
    }
}

main();
