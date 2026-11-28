// Display cart items and totals

function renderCart() {
    const cartItems = document.getElementById("cartItems");

    if (!cartItems) {
        return;
    }

    const cart = getCart();
    cartItems.innerHTML = "";

    let subtotal = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    for (let i = 0; i < cart.length; i++) {
        const item = cart[i];
        subtotal += item.price;

        let itemHTML =
            "<div class='cart-item'>" +
            "<h4>" + (item.name || (item.size + " Pizza")) + "</h4>";

        if (item.type === "drink") {
            itemHTML +=
                "<p>Price: " + money(item.price) + "</p>";
        } else {
            itemHTML +=
                "<p>Size: " +
                (item.size.charAt(0).toUpperCase() + item.size.slice(1)) +
                "</p>" +
                "<p>Crust: " + item.crust + "</p>" +
                "<p>Toppings: " +
                (item.toppings && item.toppings.length > 0
                    ? item.toppings.join(", ")
                    : "None") +
                "</p>" +
                "<p>Price: " + money(item.price) + "</p>";
        }

        itemHTML +=
            "<button onclick='removePizza(" + i + ")'>Remove</button>" +
            "</div>";

        cartItems.innerHTML += itemHTML;
    }

    let tax = subtotal * 0.0675;
    let total = subtotal + tax;

    document.getElementById("subtotal").textContent =
        "Subtotal: " + money(subtotal);

    document.getElementById("tax").textContent =
        "Tax: " + money(tax);

    document.getElementById("total").textContent =
        "Total: " + money(total);
}

// Remove a pizza
function removePizza(index) {
    let cart = getCart();
    saveCartUndo();
    cart.splice(index, 1);
    saveCart(cart);

    renderCart();
}

// Clear the cart
function clearCart() {
    saveCartUndo();
    saveCart([]);

    renderCart();
}

// Undo the last cart action
function undoCartAction() {
    let previousCart = sessionStorage.getItem("previousCart");

    if (previousCart) {
        saveCart(JSON.parse(previousCart));
        sessionStorage.removeItem("previousCart");
        renderCart();
    } else {
        alert("Nothing to undo.");
    }
}


 //load cart and initialize page features
document.addEventListener("DOMContentLoaded", function () {
    renderCart();
});