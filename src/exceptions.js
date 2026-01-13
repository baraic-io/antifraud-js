
class ErrInternalError extends Error {
    constructor(message = null) {
        super(message);
        this.name = "ErrInternalError";
        this.message = message;
    }
}

class ErrRequestFailed extends Error {
    constructor(url = null, code = null, message = null) {
        super(message);
        this.name = "ErrRequestFailed";
        this.url = url;
        this.code = code;
        this.message = message;
    }
}

module.exports = {
    ErrInternalError,
    ErrRequestFailed
};
