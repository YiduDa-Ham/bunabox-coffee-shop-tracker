
// ============================================
// BUNABOX COFFEE SHOP ORDER TRACKER
// ============================================


// A. SHOP INFORMATION

const shop = {
    name: "BunaBox",
    location: "Addis Ababa",
    owner: "Selam",

    contact: {
        phone: "0912345678",
        email: "bunabox@gmail.com"
    }
};


// B. CUSTOMER ORDERS

const orders = [
    {
        orderId: "#001",
        customer: "Abel",
        item: "Coffee",
        quantity: 2,
        price: 80,
        status: "Paid",
        note: "With sugar"
    },
    {
        orderId: "#002",
        customer: "Sara",
        item: "Tea",
        quantity: 1,
        price: 40,
        status: "Paid"
    },
    {
        orderId: "#003",
        customer: "Dawit",
        item: "Sandwich",
        quantity: 2,
        price: 120,
        status: "Pending",
        note: "No onions"
    },
    {
        orderId: "#004",
        customer: "Liya",
        item: "Macchiato",
        quantity: 1,
        price: 100,
        status: "Paid"
    },
    {
        orderId: "#005",
        customer: "Mahi",
        item: "Juice",
        quantity: 1,
        price: 90,
        status: "Paid"
    },
    {
        orderId: "#006",
        customer: "Nahom",
        item: "Cake",
        quantity: 2,
        price: 70,
        status: "Pending"
    }
];


// C. FUNCTIONS

// Calculate the total price of an order
function calculateTotal(order) {
    return order.quantity * order.price;
}


// Function expression to format money
const formatMoney = function(amount) {
    return amount.toFixed(2) + " ETB";
};


// Arrow function to count orders
const countOrders = () => orders.length;


// Function with a default parameter
function welcomeCustomer(name = "Customer") {
    return `Welcome to BunaBox, ${name}!`;
}


// Function using rest parameters
function displayExtraInfo(...info) {
    console.log(info.join(", "));
}


// Function that accepts a callback
function displayOrders(callback) {
    orders.forEach(function(order) {
        callback(order);
    });
}


// D. CALCULATE ORDER TOTALS

// map() creates a new array containing order totals
const orderTotals = orders.map(function(order) {
    return calculateTotal(order);
});


// E. ORDER ANALYSIS

// Get paid and pending orders using filter()
const paidOrders = orders.filter(function(order) {
    return order.status === "Paid";
});

const pendingOrders = orders.filter(function(order) {
    return order.status === "Pending";
});


// Calculate total revenue from paid orders
const revenue = paidOrders.reduce(function(total, order) {
    return total + calculateTotal(order);
}, 0);


// Calculate outstanding amount
const outstanding = pendingOrders.reduce(function(total, order) {
    return total + calculateTotal(order);
}, 0);


// Calculate total order value
const totalOrderValue = orders.reduce(function(total, order) {
    return total + calculateTotal(order);
}, 0);


// Calculate average order value
const averageOrderValue = totalOrderValue / orders.length;


// Find the most expensive order
let mostExpensiveOrder = orders[0];

for (let i = 1; i < orders.length; i++) {
    if (calculateTotal(orders[i]) > calculateTotal(mostExpensiveOrder)) {
        mostExpensiveOrder = orders[i];
    }
}


// Find the cheapest order
let cheapestOrder = orders[0];

for (let i = 1; i < orders.length; i++) {
    if (calculateTotal(orders[i]) < calculateTotal(cheapestOrder)) {
        cheapestOrder = orders[i];
    }
}


// Get unique items
const uniqueItems = [...new Set(orders.map(order => order.item))];


// F. CUSTOMER SEARCH

const searchName = "Liya";

const searchedOrder = orders.find(function(order) {
    return order.customer.toLowerCase() === searchName.toLowerCase();
});


// G. FILTER ORDERS BY ITEM

const coffeeOrders = orders.filter(function(order) {
    return order.item === "Coffee";
});


// H. CONTROL FLOW AND LOGIC

// if and else
if (revenue > 0) {
    console.log("The shop has collected money today.");
} else {
    console.log("No money has been collected yet.");
}


// Logical AND operator
const hasPaidOrders = paidOrders.length > 0;
const hasPendingOrders = pendingOrders.length > 0;

if (hasPaidOrders && hasPendingOrders) {
    console.log("The shop has both paid and pending orders.");
}


// Logical OR operator
if (shop.owner === "Selam" || shop.owner === "Abel") {
    console.log("Owner information verified.");
}


// Ternary operator
const shopStatus = orders.length > 0 ? "Active" : "No Orders";


// Truthy and falsy values
const shopNote = shop.contact.phone;

if (shopNote) {
    console.log("Shop contact information is available.");
} else {
    console.log("No contact information available.");
}


// Switch statement
function getItemCategory(item) {
    switch (item) {
        case "Coffee":
        case "Macchiato":
        case "Tea":
            return "Hot Drink";

        case "Juice":
            return "Cold Drink";

        case "Sandwich":
        case "Cake":
            return "Food";

        default:
            return "Other";
    }
}


// Type conversion
const quantityText = "2";
const convertedQuantity = Number(quantityText);

console.log("Converted quantity:", convertedQuantity);


// Type coercion
const coercionExample = "10" + 5;

console.log("Type coercion example:", coercionExample);


// I. DESTRUCTURING AND SPREAD OPERATOR

// Object destructuring
const { name, location, owner } = shop;


// Spread operator creates a new copy with an updated status
const updatedOrder = {
    ...orders[0],
    status: "Paid"
};


// Rest parameter example
displayExtraInfo("BunaBox", "Daily Report", "Addis Ababa");


// Optional chaining
console.log("Order note:", orders[0].note);
console.log("Second order note:", orders[1].note?.toUpperCase() || "No note");


// J. DISPLAY CUSTOMER ORDERS

console.log("\n============================================");
console.log("       BUNABOX COFFEE SHOP DAILY REPORT");
console.log("============================================");

console.log("Shop:", name);
console.log("Location:", location);
console.log("Owner:", owner);
console.log("Phone:", shop.contact.phone);

console.log("\nCUSTOMER ORDERS");
console.log("--------------------------------------------");


// Display orders using a callback function
displayOrders(function(order) {
    const total = calculateTotal(order);

    console.log(
        `${order.orderId} | ${order.customer} | ${order.item} | ` +
        `Qty: ${order.quantity} | Total: ${total} ETB | ${order.status}`
    );
});


// K. ORDER SUMMARY

console.log("\n--------------------------------------------");
console.log("ORDER SUMMARY");
console.log("--------------------------------------------");

console.log("Total Orders:", countOrders());
console.log("Paid Orders:", paidOrders.length);
console.log("Pending Orders:", pendingOrders.length);


// L. FINANCIAL SUMMARY

console.log("\n--------------------------------------------");
console.log("FINANCIAL SUMMARY");
console.log("--------------------------------------------");

console.log("Revenue Collected:", formatMoney(revenue));
console.log("Outstanding Amount:", formatMoney(outstanding));
console.log("Total Order Value:", formatMoney(totalOrderValue));
console.log("Average Order Value:", formatMoney(averageOrderValue));


// M. MOST EXPENSIVE ORDER

console.log("\n--------------------------------------------");
console.log("MOST EXPENSIVE ORDER");
console.log("--------------------------------------------");

console.log("Customer:", mostExpensiveOrder.customer);
console.log("Item:", mostExpensiveOrder.item);
console.log("Order Total:", formatMoney(calculateTotal(mostExpensiveOrder)));
console.log("Payment Status:", mostExpensiveOrder.status);


// N. CHEAPEST ORDER

console.log("\n--------------------------------------------");
console.log("CHEAPEST ORDER");
console.log("--------------------------------------------");

console.log("Customer:", cheapestOrder.customer);
console.log("Item:", cheapestOrder.item);
console.log("Order Total:", formatMoney(calculateTotal(cheapestOrder)));


// O. UNIQUE ITEMS ORDERED

console.log("\n--------------------------------------------");
console.log("UNIQUE ITEMS ORDERED");
console.log("--------------------------------------------");

console.log(uniqueItems.join(", "));


// P. CUSTOMER SEARCH

console.log("\n--------------------------------------------");
console.log("CUSTOMER SEARCH");
console.log("--------------------------------------------");

console.log("Searching for:", searchName);

if (searchedOrder) {
    console.log("Customer:", searchedOrder.customer);
    console.log("Item:", searchedOrder.item);
    console.log("Quantity:", searchedOrder.quantity);
    console.log("Payment Status:", searchedOrder.status);
} else {
    console.log("Customer not found.");
}


// Q. FILTER BY ITEM

console.log("\n--------------------------------------------");
console.log("COFFEE ORDERS");
console.log("--------------------------------------------");

coffeeOrders.forEach(function(order) {
    console.log(order.customer, "-", order.item);
});


// R. ITEM CATEGORIES

console.log("\n--------------------------------------------");
console.log("ITEM CATEGORIES");
console.log("--------------------------------------------");

orders.forEach(function(order) {
    console.log(order.item, "-", getItemCategory(order.item));
});


// S. JSON CONVERSION AND PARSING

// Convert JavaScript object into JSON text
const jsonData = JSON.stringify({
    shop: shop,
    orders: orders,
    totalOrders: countOrders(),
    revenue: revenue,
    outstanding: outstanding
}, null, 2);

console.log("\n--------------------------------------------");
console.log("JSON REPORT");
console.log("--------------------------------------------");

console.log(jsonData);


// Convert JSON text back into a JavaScript object
const parsedData = JSON.parse(jsonData);

console.log("\nPARSED JSON DATA");
console.log("Shop Name:", parsedData.shop.name);
console.log("Total Orders:", parsedData.totalOrders);
console.log("Revenue:", formatMoney(parsedData.revenue));


// T. FINAL DAILY SUMMARY

console.log("\n============================================");
console.log("FINAL DAILY SUMMARY");
console.log("============================================");

console.log(`${shop.name} received ${countOrders()} customer orders today.`);
console.log(`${paidOrders.length} customers have paid.`);
console.log(`${pendingOrders.length} orders are still pending.`);
console.log(`The shop collected ${formatMoney(revenue)}.`);
console.log(`The outstanding amount is ${formatMoney(outstanding)}.`);
console.log(`The shop's current status is: ${shopStatus}.`);

console.log("\n============================================");
console.log("             END OF REPORT");
console.log("============================================");
