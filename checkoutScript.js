// Checkout page functions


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


let placingOrder = false;

function startOrderProgress() {
    const status = document.getElementById("orderStatus");
    status.textContent = "";
    status.style.cssText = "margin-top:16px;text-align:center;font-weight:bold;";

    const label = document.createElement("p");
    label.textContent = "Placing your order...";

    const track = document.createElement("div");
    track.style.cssText = "height:12px;background:#ddd;border-radius:6px;overflow:hidden;";

    const fill = document.createElement("div");
    fill.style.cssText = "height:100%;width:10%;background:#002868;transition:width .2s linear;";

    track.appendChild(fill);
    status.appendChild(label);
    status.appendChild(track);

    let percent = 10;

    const timer = setInterval(function () {
        percent += (90 - percent) * 0.1;
        fill.style.width = percent + "%";
    }, 200);

    return {
        finish: function () {
            clearInterval(timer);
            fill.style.width = "100%";
            label.textContent = "Order placed!";
        },
        fail: function (message) {
            clearInterval(timer);
            status.textContent = message;
        }
    };
}

function placeOrder(event) {
    event.preventDefault();

    if (placingOrder) {
        return;
    }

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
        address: document.getElementById("address").value + ", " + document.getElementById("city").value,
        items: cart,
        subtotal: subtotal,
        tax: tax,
        total: subtotal + tax
    };

    placingOrder = true;

    const submitButton = event.submitter || document.querySelector('#checkoutForm button[type="submit"]');

    if (submitButton) {
        submitButton.disabled = true;
    }

    const progress = startOrderProgress();

    fetch("confirmation.html", { cache: "no-store" })
        .then(function (response) {
            if (!response.ok) {
                throw new Error("Request failed");
            }

            progress.finish();

            localStorage.setItem("kentPizzaOrder", JSON.stringify(order));
            saveCart([]);
            sessionStorage.removeItem("previousCart");

            setTimeout(function () {
                window.location.href = "confirmation.html";
            }, 300);
        })
        .catch(function () {
            progress.fail("Could not place your order. Check your connection and try again.");
            placingOrder = false;

            if (submitButton) {
                submitButton.disabled = false;
            }
        });
}

const checkoutForm = document.getElementById("checkoutForm");

if (checkoutForm) {
    checkoutForm.addEventListener("submit", placeOrder);
    renderCheckout();
}
