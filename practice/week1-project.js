const isEmpty = (text) => {
    if (text === '') {
        return true;
    } else {
        return false;
    }
};
console.log(isEmpty(''));
console.log(isEmpty('Hello'));

const getCartLabel = (count) => {
  if (count === 0) {
    return 'Cart is empty';
  } else {
    return count + ' items';
  }
};

console.log(getCartLabel(0));   // Cart is empty
console.log(getCartLabel(1));   // 1 items
console.log(getCartLabel(3));   // 3 items

    const isFreeShipping = (total) => {
        if (total >= 50) {
            return true;
        }
        else {
            return false;
        }
    };

    console.log(isFreeShipping(50));
    console.log(isFreeShipping(49.99));

const getDiscount = (price, percent) => {
  return price * percent / 100;
};

console.log(getDiscount(100, 10));   // 10
console.log(getDiscount(250, 20));   // 50
console.log(getDiscount(100, 0));    // 0

const isStrongPassword = (password) => {
    if (password.length >= 8) {
return true;
    } 
    else {
        return false;
    }
};
console.log(isStrongPassword("password123"));
console.log(isStrongPassword("pass"));

const getGreeting = (name) => {
    if (name) {
        return 'Hello, ' + name;
    }
    else {
        return 'Hello, Guest';
    }
    };
    console.log(getGreeting('Arpita'));
