// Confirmation page functions
 
// Show the saved order details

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

    let itemsHTML = "";

    for (let i = 0; i < order.items.length; i++) {
        const item = order.items[i];

        let itemHTML =
            "<div class='cart-item'>" +
            "<h4>" + (item.name || (item.size + " Pizza")) + "</h4>";

        // Drinks do not have crust or toppings
        if (item.type === "drink") {
            itemHTML +=
                "<p>Price: " + money(item.price) + "</p>";
        } else {
            itemHTML +=
                "<p>Crust: " + item.crust + "</p>" +
                "<p>Toppings: " +
                (item.toppings && item.toppings.length > 0
                    ? item.toppings.join(", ")
                    : "None") +
                "</p>" +
                "<p>Price: " + money(item.price) + "</p>";
        }

        itemHTML += "</div>";
        itemsHTML += itemHTML;
    }

    // Update the page once after building all items
    confirmedItems.innerHTML =
        itemsHTML || "<p>No items found.</p>";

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