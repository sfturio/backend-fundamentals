// Example orders (simulating data from a database)
const orders = [
  { id: 1, total: 100, paid: true },
  { id: 2, total: 250, paid: false },
  { id: 3, total: 80, paid: true }
];

/**
 * Returns only paid orders
 */
function getPaidOrders(orderList) {
  return orderList.filter(function (order) {
    return order.paid === true;
  });
}

/**
 * Calculates total revenue (all orders)
 */
function getTotalRevenue(orderList) {
  return orderList.reduce(function (accumulator, order) {
    return accumulator + order.total;
  }, 0);
}

/**
 * Calculates revenue only from paid orders
 */
function getPaidRevenue(orderList) {
  const paidOrders = orderList.filter(function (order) {
    return order.paid === true;
  });

  return paidOrders.reduce(function (accumulator, order) {
    return accumulator + order.total;
  }, 0);
}

/**
 * Checks if there is any order above 200
 */
function hasHighValueOrder(orderList) {
  return orderList.some(function (order) {
    return order.total > 200;
  });
}


// Testing results in console
console.log("Paid Orders:", getPaidOrders(orders));
console.log("Total Revenue:", getTotalRevenue(orders));
console.log("Paid Revenue:", getPaidRevenue(orders));
console.log("Has High Value Order:", hasHighValueOrder(orders));