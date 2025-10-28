const crypto = require('crypto');

function cryptoHash(input) {
    return crypto.createHash('sha256').update(input).digest('hex');
}

function batSignalStatus(action) {
    if (action === 'ON') {
        return true;
    } else if (action === 'OFF') {
        return false;
    }
}

module.exports = { cryptoHash, batSignalStatus };