// Delivery fee calculator
// Rules: Free delivery for members or orders of 50 GEL or more.
// Otherwise, 3 GEL + 0.5 GEL per kilometer.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
const baseFee = 3;
const pricePerKm = 0.5;
const deliveryFee = baseFee + distanceKm * pricePerKm;

// decision
let finalFee;

if (isMember || orderTotal >= 50) {
    finalFee = 0;
} else {
    finalFee = deliveryFee;
}

// result
console.log(`Order total: ${orderTotal} GEL, delivery fee: ${finalFee} GEL.`);

