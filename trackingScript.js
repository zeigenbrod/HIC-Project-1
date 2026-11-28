// Tracking page functions
 
// Show the saved order number and total
function renderTracking() {
    const orderNumber = document.getElementById("orderNumber");
 
    if (!orderNumber) {
        return;
    }
 
    const order = JSON.parse(localStorage.getItem("kentPizzaOrder"));
 
    if (!order) {
        orderNumber.textContent = "Order Number: No recent order found";
 
        document.getElementById("orderStatus").textContent =
            "Status: No order to track";
 
        document.getElementById("estimatedDelivery").textContent =
            "Estimated Delivery: N/A";
 
        return;
    }
 
    orderNumber.textContent = "Order Number: " + order.number;
 
    document.getElementById("trackingTotal").textContent =
        "Total: " + money(order.total);
}
 
renderTracking();