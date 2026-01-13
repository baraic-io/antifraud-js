# Baraiq Antifraud SDK for JavaScript

Official JavaScript SDK for the Baraiq Antifraud API.

## Installation

```bash
npm install @baraiq/antifraud-js
```

## Usage

```javascript
const { Client, ClientConfig, Transaction } = require('@baraiq/antifraud-js');

const config = new ClientConfig('API_HOST', 'YOUR_API_KEY');
const client = new Client(config);

const transaction = new Transaction({
  id: 'tx-123',
  amount: '100.00',
  currency: 'USD',
  source_user_id: 'user-1'
});

client.validateTransactionSync(transaction)
  .then(resolution => console.log(resolution))
  .catch(err => console.error(err));
```
