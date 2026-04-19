function validateCardNumber(cardNumber) {
    // Remove spaces and dashes from the card number
    const sanitized = cardNumber.replace(/[\s-]/g, "");

    const patterns = {
        visa: /^4[0-9]{12}(?:[0-9]{3})?$/,
        mastercard: /^(5[1-5][0-9]{14}|2[2-7][0-9]{14})$/,
        amex: /^3[47][0-9]{13}$/,
        discover: /^6(?:011|5[0-9]{2})[0-9]{12}$/   
    };

    for (let type in patterns) {
        if (patterns[type].test(sanitized)) {
            return { valid: true, type: type };
        }
    }
    return { valid: false, type: null };

}

// Example usage:
console.log(validateCardNumber("4911 1111 1111 1111")); // Visa
console.log(validateCardNumber("5500 0000 0000 0004")); // Mastercard
console.log(validateCardNumber("3400 0000 0000 009")); // Amex
console.log(validateCardNumber("6011 0000 0000 0004")); // Discover