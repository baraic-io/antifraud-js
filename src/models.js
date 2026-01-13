
class Transaction {
    constructor(data = {}) {
        this.id = data.id;
        this.source_user_id = data.source_user_id || null;
        this.source_identifier = data.source_identifier || null;
        this.source_fullname = data.source_fullname || null;
        this.source_card_number = data.source_card_number || null;
        this.source_account = data.source_account || null;
        this.target_user_id = data.target_user_id || null;
        this.target_identifier = data.target_identifier || null;
        this.target_fullname = data.target_fullname || null;
        this.target_card_number = data.target_card_number || null;
        this.target_account = data.target_account || null;
        this.merchant_id = data.merchant_id || null;
        this.merchant_terminal_id = data.merchant_terminal_id || null;
        this.merchant_mcc_code = data.merchant_mcc_code || null;
        this.date = data.date || null;
        this.time = data.time || null;
        this.amount = data.amount || null;
        this.currency = data.currency || null;
        this.payment_mode = data.payment_mode || null;
        this.transaction_type = data.transaction_type || null;
        this.transaction_country = data.transaction_country || null;
        this.transaction_city = data.transaction_city || null;
        this.transaction_channel = data.transaction_channel || null;
        this.transaction_rrn = data.transaction_rrn || null;
        this.card_type = data.card_type || null;
        this.device_id = data.device_id || null;
    }
}

class AFTransaction {
    constructor(data = {}) {
        this.transaction = data.transaction ? new Transaction(data.transaction) : null;
        this.af_id = data.af_id || null;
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

module.exports = {
    Transaction,
    AFTransaction,
    SyncResolution,
    AsyncResolution
};
