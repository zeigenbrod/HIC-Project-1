// Checkout page functions

// Show order items and totals

// Show order items and totals
function renderCheckout() {
    const checkoutSummary = document.getElementById("checkoutSummary");

    if (!checkoutSummary) {
        return;
    }

    const cart = getCart();

    let subtotal = 0;
    let itemsHTML = "";

    // Build all checkout items before updating the page
    for (let i = 0; i < cart.length; i++) {
        const item = cart[i];
        subtotal += item.price;

        let itemHTML =
            "<div class='cart-item'>" +
            "<h4>" + (item.name || (item.size + " Pizza")) + "</h4>";

        // Display drinks differently from pizzas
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

        // Add item to the string instead of updating the page
        itemsHTML += itemHTML;
    }

    // Update the page only once
    checkoutSummary.innerHTML =
        itemsHTML || "<p>Your cart is empty.</p>";

    let tax = subtotal * 0.0675;
    let total = subtotal + tax;

    document.getElementById("subtotal").textContent =
        "Subtotal: " + money(subtotal);

    document.getElementById("tax").textContent =
        "Tax: " + money(tax);

    document.getElementById("total").textContent =
        "Total: " + money(total);
}

// Place the order and clear the cart

function placeOrder(event) {
    event.preventDefault();

    const message = document.getElementById("message");
    const cart = getCart();

    if (cart.length === 0) {
        message.textContent = "Your cart is empty.";
        return;
    }

    let subtotal = 0;

    for (let i = 0; i < cart.length; i++) {
        subtotal += cart[i].price;
    }

    let tax = subtotal * 0.0675;

    const order = {
        number: Math.floor(100000 + Math.random() * 900000),
        date: new Date().toLocaleDateString(),
        name: document.getElementById("name").value,
        address:
            document.getElementById("address").value + ", " +
            document.getElementById("city").value + ", " +
            document.getElementById("state").value.toUpperCase() + " " +
            document.getElementById("zip").value,
        items: cart,
        subtotal: subtotal,
        tax: tax,
        total: subtotal + tax
    };

    localStorage.setItem("kentPizzaOrder", JSON.stringify(order));

    saveCart([]);
    sessionStorage.removeItem("previousCart");

    window.location.href = "confirmation.html";
}

const checkoutForm = document.getElementById("checkoutForm");

if (checkoutForm) {
    checkoutForm.addEventListener("submit", placeOrder);
    renderCheckout();
}
