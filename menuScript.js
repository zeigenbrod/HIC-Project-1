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

        const message = button.nextElementSibling;
        if (message) {
            message.textContent = drink + " added to your cart!";
        }
    });
});