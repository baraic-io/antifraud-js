const axios = require('axios');
const { SyncResolution, AsyncResolution, ServiceResolution } = require('./models');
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
                throw new ErrRequestFailed(url, error.response.status, JSON.stringify(error.response.data));
            } else if (error.request) {
                throw new ErrInternalError(`No response received: ${error.message}`);
            } else {
                throw new ErrInternalError(`Request setup error: ${error.message}`);
            }
        }
    }

    async validateTransactionSync(transaction) {
        const url = `${this.config.hostname}/api/gtwsvc/sync/transaction`;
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

    async validateTransactionByAML(afTransaction) {
        const url = `${this.config.hostname}/api/amlsvc/validate`;
        const data = afTransaction;

        try {
            const response = await this._doRequest(url, data);
            return new ServiceResolution(response);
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
