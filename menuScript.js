function addSpecialityPizza(name, toppings, price){
    const cart = getCart();

    saveCartUndo();

    cart.push({
        name: name,
        size: "medium",
        crust: "regular",
        toppings: toppings,
        price: price
    });

    saveCart(cart);

    updateFloatingCart();

    const messageId = name.toLowerCase().includes("margherita") ? "margherita-message" : "pepperoni-message";
    const message = document.getElementById(messageId);
    if(message){
        if(message.fadeTimer){
            clearTimeout(message.fadeTimer);
        }
        message.classList.add("show");
        message.textContent = name + " added to your cart!";
        message.fadeTimer = setTimeout(function() {
            message.classList.remove("show");
        }, 900);
    }
}


document.querySelectorAll(".drink-button").forEach(function(button) {
    button.addEventListener("click", function() {
        const drink = button.dataset.drink;
        const price = Number(button.dataset.price);

        const cart = getCart();
        saveCartUndo();

        cart.push({
            type: "drink",
            name: "Drink - " + drink,
            drink: drink,
            price: price
        });

        saveCart(cart);

        updateFloatingCart();

        const message = button.nextElementSibling;
        if (message) {
            message.textContent = drink + " added to your cart!";
        }
    });
});

// Update the floating cart shortcut
// Update the floating cart shortcut
function updateFloatingCart() {
    const cart = getCart();

    let subtotal = 0;

    for (let i = 0; i < cart.length; i++) {
        subtotal += cart[i].price;
    }

    const countElement = document.getElementById("floatingCartCount");
    const totalElement = document.getElementById("floatingCartTotal");

    if (countElement) {
        countElement.textContent = "Your Cart (" + cart.length + ")";
    }

    if (totalElement) {
        totalElement.textContent = money(subtotal);
    }
}

// Listen for cart updates
window.addEventListener("storage", updateFloatingCart);

updateFloatingCart();