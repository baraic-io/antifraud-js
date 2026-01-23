
class Transaction {
    constructor(data = {}) {
        this.id = data.id;
        this.source_user_id = data.source_user_id;
        this.source_identifier = data.source_identifier;
        this.source_fullname = data.source_fullname;
        this.source_card_number = data.source_card_number;
        this.source_account = data.source_account;
        this.target_user_id = data.target_user_id;
        this.target_identifier = data.target_identifier;
        this.target_fullname = data.target_fullname;
        this.target_card_number = data.target_card_number;
        this.target_account = data.target_account;
        this.merchant_id = data.merchant_id;
        this.merchant_terminal_id = data.merchant_terminal_id;
        this.merchant_mcc_code = data.merchant_mcc_code;
        this.date = data.date;
        this.time = data.time;
        this.amount = data.amount;
        this.currency = data.currency;
        this.payment_mode = data.payment_mode;
        this.transaction_type = data.transaction_type;
        this.transaction_status = data.transaction_status;
        this.transaction_country = data.transaction_country;
        this.transaction_city = data.transaction_city;
        this.transaction_channel = data.transaction_channel;
        this.transaction_rrn = data.transaction_rrn;
        this.card_type = data.card_type;
        this.device_id = data.device_id;
    }
}

class AFTransaction {
    constructor(data = {}) {
        this.transaction = data.transaction ? new Transaction(data.transaction) : null;
        this.af_id = data.af_id;
        this.af_datetime = data.af_datetime;
        this.af_add_date = data.af_add_date;
    }

    toJSON() {
        return {
            transaction: this.transaction,
            _AF_ID: this.af_id,
            _AF_DATETIME: this.af_datetime,
            _AF_ADD_DATE: this.af_add_date,
        }
    }
}

class SyncResolution {
    constructor(data = {}) {
        this.af_transaction = data.af_transaction ? new AFTransaction(data.af_transaction) : null;
        this.af_id = data.af_id || null;
        this.af_error = data.af_error || null;
        this.af_details = data.af_details || null;
        this.af_finalized_date = data.af_finalized_date ? new Date(data.af_finalized_date) : null;
        this.af_finalized_action = data.af_finalized_action || null;
        this.af_process_time = data.af_process_time || null;
        this.af_validated_services = data.af_validated_services || null;
        this.af_unvalidated_services = data.af_unvalidated_services || null;
        this.af_retry_attempt = data.af_retry_attempt || null;
        this.af_fraud = data.af_fraud !== undefined ? data.af_fraud : null;
        this.af_blocked = data.af_blocked !== undefined ? data.af_blocked : null;
        this.af_validated = data.af_validated !== undefined ? data.af_validated : null;
        this.af_alert = data.af_alert !== undefined ? data.af_alert : null;
    }
}

class AsyncResolution {
    constructor(data = {}) {
        this.af_id = data.af_id || null;
        this.af_datetime = data.af_datetime || null;
        this.af_add_date = data.af_add_date || null;
    }
}

class ServiceResolution {
    constructor(data = {}) {
        this.id = data.id
        this.af_id = data.af_id;
        this.txn_id = data.txn_id;
        this.service = data.service;
        this.error = data.af_error || null;
        this.details = data.af_details || null;
        this.date = data.date;
        this.action = data.action || null;
        this.process_time = data.process_time;
        this.retry = data.retry;
        this.fraud = data.fraud;
        this.blocked = data.blocked;
        this.validated = data.validated;
        this.alert = data.alert;
        this.in_whit_list = data.in_white_list;
    }
}

module.exports = {
    AFTransaction,
    Transaction,
    AsyncResolution,
    SyncResolution,
    ServiceResolution
};
