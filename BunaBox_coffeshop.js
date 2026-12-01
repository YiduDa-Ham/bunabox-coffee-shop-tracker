// BunaBox - Coffee Shop Order Tracker
// Week One JavaScript Fundamentals Project

// --------------------------------------------------
// 1. SHOP INFORMATION
// --------------------------------------------------

const shopInfo = {
    shopName: "BunaBox",
    location: "Addis Ababa",
    owner: "Hana",
    contact: {
        phone: "0912345678",
        openingTime: "8:00 AM"
    }
};

// --------------------------------------------------
// 2. CUSTOMER ORDERS
// --------------------------------------------------

const orders = [
    {
        orderId: "001",
        customerName: "Abel",
        itemName: "Coffee",
        quantity: 2,
        pricePerItem: 80,
        paymentStatus: "Paid",
        note: "No sugar"
    },
    {
        orderId: "002",
        customerName: "Sara",
        itemName: "Tea",
        quantity: 1,
        pricePerItem: 40,
        paymentStatus: "Paid"
    },
    {
        orderId: "003",
        customerName: "Dawit",
        itemName: "Sandwich",
        quantity: 2,
        pricePerItem: 120,
        paymentStatus: "Pending",
        note: "Extra cheese"
    },
    {
        orderId: "004",
        customerName: "Liya",
        itemName: "Macchiato",
        quantity: 1,
        pricePerItem: 100,
        paymentStatus: "Paid"
    },
    {
        orderId: "005",
        customerName: "Mahi",
        itemName: "Juice",
        quantity: 1,
        pricePerItem: 90,
        paymentStatus: "Paid"
    },
    {
        orderId: "006",
        customerName: "Nahom",
        itemName: "Cake",
        quantity: 2,
        pricePerItem: 70,
        paymentStatus: "Pending"
    },
    {
        orderId: "007",
        customerName: "Marta",
        itemName: "Coffee",
        quantity: 3,
        pricePerItem: 80,
        paymentStatus: "Paid",
        note: "Takeaway"
    },
    {
        orderId: "008",
        customerName: "Yonas",
        itemName: "Sandwich",
        quantity: 1,
        pricePerItem: 120,
        paymentStatus: "Pending"
    },
    {
        orderId: "009",
        customerName: "Selam",
        itemName: "Tea",
        quantity: 2,
        pricePerItem: 40,
        paymentStatus: "Paid"
    }
];

// --------------------------------------------------
// 3. FUNCTIONS
// --------------------------------------------------

// Calculate the total price of one order.
function calculateOrderTotal(order) {
    return order.quantity * order.pricePerItem;
}

// Function expression with a default parameter.
const formatMoney = function(amount, currency = "ETB") {
    return `${amount.toFixed(2)} ${currency}`;
};

// Arrow function.
const getPaymentMessage = (status) => {
    return status === "Paid" ? "Payment complete" : "Waiting for payment";
};

// Rest parameter.
function countOrders(...orderList) {
    return orderList.length;
}

// Callback function.
function displayOrders(orderList, callback) {
    orderList.forEach(function(order) {
        callback(order);
    });
}

// Discount function with a default parameter.
function applyDiscount(price, discountRate = 0.10) {
    return price - (price * discountRate);
}

// --------------------------------------------------
// 4. CALCULATE ORDER TOTALS
// --------------------------------------------------

// map() creates a new array with the total price.
const ordersWithTotals = orders.map(function(order) {
    return {
        ...order,
        total: calculateOrderTotal(order)
    };
});

// Object destructuring.
const { shopName, location, owner } = shopInfo;

// Updating an object property.
shopInfo.contact.openingTime = "7:30 AM";

// --------------------------------------------------
// 5. ORDER ANALYSIS
// --------------------------------------------------

// Total number of orders.
const totalOrders = countOrders(...ordersWithTotals);

// Separate paid and pending orders.
const paidOrders = ordersWithTotals.filter(
    order => order.paymentStatus === "Paid"
);

const pendingOrders = ordersWithTotals.filter(
    order => order.paymentStatus === "Pending"
);

const paidOrderCount = paidOrders.length;
const pendingOrderCount = pendingOrders.length;

// Calculate revenue from paid orders using reduce().
const revenueCollected = paidOrders.reduce(function(total, order) {
    return total + order.total;
}, 0);

// Calculate outstanding amount.
const outstandingAmount = pendingOrders.reduce((total, order) => {
    return total + order.total;
}, 0);

// Calculate total value of all orders.
const totalOrderValue = ordersWithTotals.reduce((total, order) => {
    return total + order.total;
}, 0);

// Calculate average order value.
const averageOrderValue = totalOrderValue / totalOrders;

// Find the most expensive order.
const mostExpensiveOrder = ordersWithTotals.reduce(function(highest, order) {
    if (order.total > highest.total) {
        return order;
    } else {
        return highest;
    }
});

// Find the cheapest order.
const cheapestOrder = ordersWithTotals.reduce(function(lowest, order) {
    if (order.total < lowest.total) {
        return order;
    } else {
        return lowest;
    }
});

// Find unique items.
const itemNames = ordersWithTotals.map(order => order.itemName);
const uniqueItems = [...new Set(itemNames)];

// Search for a specific customer.
const customerToSearch = "Liya";

const searchedOrder = ordersWithTotals.find(function(order) {
    return order.customerName.toLowerCase() === customerToSearch.toLowerCase();
});

// Filter orders by item.
const sandwichOrders = ordersWithTotals.filter(
    order => order.itemName === "Sandwich"
);

// Filter orders by payment status and item.
const paidCoffeeOrders = ordersWithTotals.filter(function(order) {
    return order.paymentStatus === "Paid" && order.itemName === "Coffee";
});

// Count orders containing more than 2 items.
const ordersWithMoreThanTwoItems = ordersWithTotals.filter(
    order => order.quantity > 2
);

// Additional revenue if pending orders are paid.
const additionalRevenue = outstandingAmount;

// --------------------------------------------------
// 6. GROUP ORDERS BY PAYMENT STATUS
// --------------------------------------------------

const ordersGroupedByStatus = {
    Paid: ordersWithTotals.filter(
        order => order.paymentStatus === "Paid"
    ),

    Pending: ordersWithTotals.filter(
        order => order.paymentStatus === "Pending"
    )
};

// --------------------------------------------------
// 7. DISPLAY SHOP INFORMATION AND ORDERS
// --------------------------------------------------

function printLine() {
    console.log("============================================================");
}

function printShopInformation() {
    printLine();

    console.log("             BUNABOX COFFEE SHOP DAILY REPORT");

    printLine();

    console.log(`Shop: ${shopName}`);
    console.log(`Location: ${location}`);
    console.log(`Owner: ${owner}`);
    console.log(`Opening Time: ${shopInfo.contact?.openingTime}`);
    console.log("");
}

function printAllOrders(orderList) {

    console.log("CUSTOMER ORDERS");
    console.log("------------------------------------------------------------");

    console.log("Order  Customer  Item          Qty  Total       Status");

    console.log("------------------------------------------------------------");

    displayOrders(orderList, function(order) {

        const status = order.paymentStatus;

        const note = order.note?.trim() || "No note";

        console.log(
            `#${order.orderId.padEnd(5)}  ${order.customerName.padEnd(9)} ` +
            `${order.itemName.padEnd(13)} ${String(order.quantity).padEnd(4)} ` +
            `${formatMoney(order.total).padEnd(11)} ${status}`
        );

        if (note !== "No note") {
            console.log(`       Note: ${note}`);
        }

    });

    console.log("------------------------------------------------------------");
    console.log("");
}

function printOrderSummary() {

    console.log("ORDER SUMMARY");
    console.log("------------------------------------------------------------");

    console.log(`Total Orders: ${totalOrders}`);
    console.log(`Paid Orders: ${paidOrderCount}`);
    console.log(`Pending Orders: ${pendingOrderCount}`);

    console.log("");
}

function printFinancialSummary() {

    console.log("FINANCIAL SUMMARY");
    console.log("------------------------------------------------------------");

    console.log(`Revenue Collected: ${formatMoney(revenueCollected)}`);
    console.log(`Outstanding Amount: ${formatMoney(outstandingAmount)}`);
    console.log(`Total Order Value: ${formatMoney(totalOrderValue)}`);
    console.log(`Average Order Value: ${formatMoney(averageOrderValue)}`);

    console.log("");
}

function printMostExpensiveOrder() {

    console.log("MOST EXPENSIVE ORDER");
    console.log("------------------------------------------------------------");

    console.log(`Customer: ${mostExpensiveOrder.customerName}`);
    console.log(`Item: ${mostExpensiveOrder.itemName}`);
    console.log(`Order Total: ${formatMoney(mostExpensiveOrder.total)}`);
    console.log(`Payment Status: ${mostExpensiveOrder.paymentStatus}`);

    console.log("");
}

function printSearchResult() {

    console.log("CUSTOMER SEARCH");
    console.log("------------------------------------------------------------");

    console.log(`Searching for: ${customerToSearch}`);

    if (searchedOrder) {

        console.log(`Customer: ${searchedOrder.customerName}`);
        console.log(`Item: ${searchedOrder.itemName}`);
        console.log(`Quantity: ${searchedOrder.quantity}`);
        console.log(`Payment Status: ${searchedOrder.paymentStatus}`);

    } else {

        console.log("Customer order was not found.");

    }

    console.log("");
}

// --------------------------------------------------
// 8. CONTROL FLOW AND FILTERED ORDERS
// --------------------------------------------------

function printPaymentMessage(order) {

    if (order.total >= 200 && order.paymentStatus === "Pending") {

        console.log(`${order.customerName} has a large order that is still pending.`);

    } else if (order.paymentStatus === "Paid") {

        console.log(`${order.customerName}: ${getPaymentMessage(order.paymentStatus)}.`);

    } else {

        console.log(`${order.customerName}: Payment is pending.`);

    }

    // Switch statement.
    switch (order.paymentStatus) {

        case "Paid":
            break;

        case "Pending":
            break;

        default:
            console.log("Unknown payment status.");

    }
}

function printFilteredOrders() {

    console.log("FILTERED ORDERS");
    console.log("------------------------------------------------------------");

    console.log("Sandwich orders:");

    sandwichOrders.forEach(order => {
        console.log(`${order.customerName} - ${order.itemName} - ${formatMoney(order.total)}`);
    });

    console.log("Paid coffee orders:");

    paidCoffeeOrders.forEach(order => {
        console.log(`${order.customerName} - ${order.itemName} - ${formatMoney(order.total)}`);
    });

    console.log("");
}

function printUniqueItems() {

    console.log("UNIQUE ITEMS ORDERED");
    console.log("------------------------------------------------------------");

    console.log(uniqueItems.join(", "));

    console.log("");
}

// --------------------------------------------------
// 9. OPTIONAL CHALLENGES
// --------------------------------------------------

function printExtraChallenges() {

    console.log("ADDITIONAL INFORMATION");
    console.log("------------------------------------------------------------");

    console.log(`Cheapest Order: ${cheapestOrder.customerName} - ${formatMoney(cheapestOrder.total)}`);

    console.log(`Orders with more than 2 items: ${ordersWithMoreThanTwoItems.length}`);

    console.log(`Additional revenue if pending orders are paid: ${formatMoney(additionalRevenue)}`);

    // Apply default 10% discount.
    const discountedCoffeePrice = applyDiscount(80);

    console.log(`Coffee price after 10% discount: ${formatMoney(discountedCoffeePrice)}`);

    // Apply a custom 15% discount.
    const specialDiscountPrice = applyDiscount(120, 0.15);

    console.log(`Sandwich price after 15% discount: ${formatMoney(specialDiscountPrice)}`);

    // Create an updated copy using spread syntax.
    const originalOrder = ordersWithTotals[0];

    const updatedOrderCopy = {
        ...originalOrder,
        paymentStatus: "Pending"
    };

    console.log(`Original first order status: ${originalOrder.paymentStatus}`);

    console.log(`Copied first order status: ${updatedOrderCopy.paymentStatus}`);

    console.log("");
}

// Group orders by payment status.
function printGroupedOrders() {

    console.log("ORDERS GROUPED BY PAYMENT STATUS");
    console.log("------------------------------------------------------------");

    console.log("PAID ORDERS:");

    ordersGroupedByStatus.Paid.forEach(order => {
        console.log(`${order.customerName} - ${order.itemName} - ${formatMoney(order.total)}`);
    });

    console.log("PENDING ORDERS:");

    ordersGroupedByStatus.Pending.forEach(order => {
        console.log(`${order.customerName} - ${order.itemName} - ${formatMoney(order.total)}`);
    });

    console.log("");
}

// --------------------------------------------------
// 10. TYPE CONVERSION, COERCION AND LOGIC
// --------------------------------------------------

// Type conversion.
const sampleQuantity = "3";

const convertedQuantity = Number(sampleQuantity);

// Type coercion.
const coercionExample = "Order number: " + 5;

// Truthy and falsy values.
const shopHasOrders = orders.length > 0;

if (shopHasOrders) {

    console.log("The shop has orders today.");

} else {

    console.log("There are no orders today.");

}

// Ternary operator.
const shopStatus = shopHasOrders ? "Open for orders" : "No orders yet";

// Display conversion and coercion examples.
console.log(`Type conversion example: "${sampleQuantity}" becomes ${convertedQuantity}.`);

console.log(`Type coercion example: ${coercionExample}`);

console.log(`Shop status: ${shopStatus}`);

console.log("");

// --------------------------------------------------
// 11. JSON CONVERSION AND PARSING
// --------------------------------------------------

const dailyReport = {

    shop: shopInfo,

    statistics: {
        totalOrders: totalOrders,
        paidOrders: paidOrderCount,
        pendingOrders: pendingOrderCount
    },

    financialSummary: {
        revenueCollected: revenueCollected,
        outstandingAmount: outstandingAmount,
        totalOrderValue: totalOrderValue,
        averageOrderValue: averageOrderValue
    }

};

// Convert JavaScript object into JSON.
const reportJSON = JSON.stringify(dailyReport, null, 2);

// Parse JSON back into JavaScript.
const parsedReport = JSON.parse(reportJSON);

function printJSONReport(report) {

    console.log("JSON DAILY REPORT");
    console.log("------------------------------------------------------------");

    console.log(`Shop Name: ${report.shop.shopName}`);

    console.log(`Total Orders: ${report.statistics.totalOrders}`);

    console.log(`Paid Orders: ${report.statistics.paidOrders}`);

    console.log(`Pending Orders: ${report.statistics.pendingOrders}`);

    console.log(`Revenue: ${formatMoney(report.financialSummary.revenueCollected)}`);

    console.log(`Outstanding: ${formatMoney(report.financialSummary.outstandingAmount)}`);

    console.log("");
}

// --------------------------------------------------
// 12. FINAL DAILY SUMMARY
// --------------------------------------------------

function printFinalSummary() {

    console.log("FINAL DAILY SUMMARY");
    console.log("------------------------------------------------------------");

    if (paidOrderCount > pendingOrderCount || paidOrderCount === pendingOrderCount) {

        console.log("Most orders have been paid or the payment counts are equal.");

    } else {

        console.log("More orders are still waiting for payment.");

    }

    console.log(`BunaBox received ${formatMoney(revenueCollected)} from ${paidOrderCount} paid orders.`);

    console.log(`${pendingOrderCount} orders are pending, with ${formatMoney(outstandingAmount)} still to collect.`);

    console.log(`There are ${uniqueItems.length} different products in today's orders.`);

    console.log("");
}

// --------------------------------------------------
// 13. RUN THE PROGRAM
// --------------------------------------------------

printShopInformation();

printAllOrders(ordersWithTotals);

printOrderSummary();

printFinancialSummary();

printMostExpensiveOrder();

printUniqueItems();

printSearchResult();

printFilteredOrders();

printExtraChallenges();

printGroupedOrders();

// Display payment messages.
console.log("PAYMENT STATUS CHECK");
console.log("------------------------------------------------------------");

ordersWithTotals.forEach(printPaymentMessage);

console.log("");

printJSONReport(parsedReport);

printFinalSummary();

printLine();

console.log("                    END OF REPORT");

printLine();