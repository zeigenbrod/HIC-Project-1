// Confirmation page functions
 
// Show the saved order details
function renderConfirmation() {
    const confirmedItems = document.getElementById("confirmedItems");
 
    if (!confirmedItems) {
        return;
    }
 
    const order = JSON.parse(localStorage.getItem("kentPizzaOrder"));
 
    if (!order) {
        confirmedItems.innerHTML = "<p>No recent order found.</p>";
        return;
    }
 
    document.getElementById("orderNumber").textContent =
        "Order Number: " + order.number;
 
    document.getElementById("orderDate").textContent =
        "Order Date: " + order.date;
 
    confirmedItems.innerHTML = "";
 
    for (let i = 0; i < order.items.length; i++) {
        let pizza = order.items[i];
 
        confirmedItems.innerHTML +=
            "<div class='cart-item'>" +
            "<h4>" + (pizza.name || (pizza.size + " Pizza")) + "</h4>" +
            "<p>Crust: " + pizza.crust + "</p>" +
            "<p>Toppings: " + (pizza.toppings.length > 0
                ? pizza.toppings.join(", ")
                : "None") + "</p>" +
            "<p>Price: " + money(pizza.price) + "</p>" +
            "</div>";
    }
 
    document.getElementById("deliveryName").textContent =
        "Name: " + order.name;
 
    document.getElementById("deliveryAddress").textContent =
        "Address: " + order.address;
 
    document.getElementById("confirmedSubtotal").textContent =
        "Subtotal: " + money(order.subtotal);
 
    document.getElementById("confirmedTax").textContent =
        "Tax: " + money(order.tax);
 
    document.getElementById("confirmedTotal").textContent =
        "Total: " + money(order.total);
}
 
renderConfirmation();