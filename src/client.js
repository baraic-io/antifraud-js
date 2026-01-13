const axios = require('axios');
const { Transaction, SyncResolution, AsyncResolution } = require('./models');
const { ErrRequestFailed, ErrInternalError } = require('./exceptions');

class ClientConfig {
    constructor(hostname, apiKey) {
        this.hostname = hostname;
        this.apiKey = apiKey;
    }
}

class Client {
    constructor(config) {
        this.config = config;
    }

    async _doRequest(url, data) {
        const headers = {
            'X-API-Key': this.config.apiKey,
            'Content-Type': 'application/json'
        };

        try {
            const response = await axios.post(url, data, { headers });
            return response.data;
        } catch (error) {
            if (error.response) {
                // The request was made and the server responded with a status code
                // that falls out of the range of 2xx
                throw new ErrRequestFailed(url, error.response.status, JSON.stringify(error.response.data));
            } else if (error.request) {
                // The request was made but no response was received
                throw new ErrInternalError(`No response received: ${error.message}`);
            } else {
                // Something happened in setting up the request that triggered an Error
                throw new ErrInternalError(`Request setup error: ${error.message}`);
            }
        }
    }

    async validateTransactionSync(transaction) {
        const url = `${this.config.hostname}/api/gtwsvc/sync/transaction`;
        // Ensure we are passing plain objects.
        // referencing the constructor or just passing the object if it matches the structure.
        // In JS passing the object directly usually works if properties match.
        // But to be safe and match Python's model_dump, we can rely on the fact that our Transaction class just has fields.
        const data = transaction;

        try {
            const response = await this._doRequest(url, data);
            return new SyncResolution(response);
        } catch (e) {
            if (e instanceof ErrRequestFailed) {
                throw e;
            }
            throw new ErrInternalError(`internal error: ${e.message}`);
        }
    }

    async validateTransactionAsync(transaction) {
        const url = `${this.config.hostname}/api/gtwsvc/async/transaction`;
        const data = transaction;

        try {
            const response = await this._doRequest(url, data);
            return new AsyncResolution(response);
        } catch (e) {
            if (e instanceof ErrRequestFailed) {
                throw e;
            }
            throw new ErrInternalError(`internal error: ${e.message}`);
        }
    }
}

module.exports = {
    Client,
    ClientConfig
};
