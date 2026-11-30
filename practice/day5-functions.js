const isValidEmail = (email) => {
    if(email.includes('@')) {
        return true;
    }
    else {
        return false;
    }
}
console.log(isValidEmail('arpita@gmail.com'));
console.log(isValidEmail('arpita.gmail.com'));

const formatPrice=(price) => '$' + price.toFixed(2);
console.log(formatPrice(29.99));
console.log(formatPrice(9.99));

const getLoginResult =(username) => {
    if (username === 'standard_user') {
        return 'success';
    } else if (username === 'locked_out_user') {
        return 'locked';
    } else {
        return 'invalid';
    }
}
console.log(getLoginResult('standard_user'));
console.log(getLoginResult('locked_out_user'));
console.log(getLoginResult('invalid_user'));
console.log(getLoginResult('new_user'));

console.log(getLoginResult('locked_out_user'));   // locked
console.log(getLoginResult('random_user'));       // invalid
console.log(formatPrice(9.5));                    // $9.50


const isPassing = (score) => {
    if (score >= 40) {
        return true;
    }
    else {
        return false;
    }
};
console.log(isPassing(40));
console.log(isPassing(39));