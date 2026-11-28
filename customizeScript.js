//Customize page functions

function getPizzaDetails() {
    const size = document.getElementById("pizzaSize").value;
    const crust = document.getElementById("pizzaCrust").value;

    const sizePrices = { Small: 8.99, Medium: 12.99, Large: 15.99
    };

    const crustPrices = { thin: 0, regular: 0};

    let toppings = [];
    let toppingPrice = 0;

    //topping adding functionality

    document.querySelectorAll('input[name="toppings"]:checked')
        .forEach(function (topping) {
            toppings.push(topping.value);
            toppingPrice += Number(topping.dataset.price || 0);
        });

    const total = (sizePrices[size] || 8.99) + (crustPrices[crust] || 0) + toppingPrice;

    return {
        size: size,
        crust: crust,
        toppings: toppings,
        price: total
    };
}

// Update the pizza description and price
function updatePizzaSummary() {
    const pizza = getPizzaDetails();

    const summary = document.getElementById("pizzaSummary");
    const price = document.getElementById("pizzaPrice");

    if (summary) {
        summary.textContent =
            pizza.size.charAt(0).toUpperCase() + pizza.size.slice(1) +
            " pizza with " + pizza.crust + " crust" +
            (pizza.toppings.length
                ? " and " + pizza.toppings.join(", ")
                : "");
    }

    if (price) {
        price.textContent = "Total: " + money(pizza.price);
    }
}

// Reset pizza to default
function undoPizza() {
    document.getElementById("pizzaSize").value = "Small";
    document.getElementById("pizzaCrust").value = "thin";

    document.querySelectorAll('input[name="toppings"]')
        .forEach(function (topping) {
            topping.checked = false;
        });

    updatePizzaSummary();

    const message = document.getElementById("message");
    if (message) {
        message.textContent = "Pizza options have been reset.";
    }
}

function addPizzaToCart() {
    const pizza = getPizzaDetails();
    const cart = getCart();

    saveCartUndo();

    cart.push(pizza);
    saveCart(cart);

    const message = document.getElementById("message");
    if (message) {
        message.textContent = "Pizza added to your cart!";
    }
}

// Update pizza price when an option changes
document.addEventListener("change", function (event) {
    if (event.target.id === "pizzaSize" || event.target.id === "pizzaCrust" || event.target.name === "toppings") {
        updatePizzaSummary();
    }
});


 //load cart and initialize page features
document.addEventListener("DOMContentLoaded", function () {
    const sizeSelect = document.getElementById("pizzaSize");
    //only run the preset logic on the customization page
    if (sizeSelect) {
        const params = new URLSearchParams(window.location.search);
        const pizzaType = params.get("pizza");
        //default specialty pizzas to medium
        if (pizzaType === "margherita" || pizzaType === "pepperoni") {
            sizeSelect.value = "medium";
            document.getElementById("pizzaCrust").value = "regular";
        }
        //preset toppings for each specialty pizza
        const presets = {
            margherita: ["tomatoes", "basil"],
            pepperoni: ["pepperoni"]
        };
        if (presets[pizzaType]) {
            document.querySelectorAll('input[name="toppings"]').forEach(function (topping) {
                topping.checked = presets[pizzaType].includes(topping.value);
            });
        }
        //update the displayed price and summary
        updatePizzaSummary();
    }
});