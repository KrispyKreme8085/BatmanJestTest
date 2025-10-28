// Crypto Hash - Can You use Matchers to make sure the hashing is correctly 
// checking against the given key.

// Create the toggle function for the batsignal status. Then test the functionality.
// Update the route to include this function. 

const { cryptoHash, batSignalStatus } = require("../functions")

describe('Crypto Tests', () => {
    const crypto = require('crypto');
    
    const VALID_HASH = crypto.createHash('sha256').update("JimGordan").digest('hex');

    it('Crypto Hash Wrong Name', () => {        
        expect(cryptoHash("JamesGordon")).not.toBe(VALID_HASH)
    })

    it('Crypto Hash Right Name', () => {
        expect(cryptoHash("JimGordan")).toBe(VALID_HASH)
    })
})

describe('Signal Tests', () => {
    it('Turn ON', () => {
        expect(batSignalStatus("ON")).toBe(true)
        expect(batSignalStatus("ON")).not.toBe(false)
    })

    it('Turn OFF', () => {
        expect(batSignalStatus("OFF")).toBe(false)
        expect(batSignalStatus("OFF")).not.toBe(true)
    })
})

