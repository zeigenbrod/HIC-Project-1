console.log("Kent Pizza is ready");


 // Cart functions

function getCart() {
    return JSON.parse(localStorage.getItem("kentPizzaCart")) || [];
}

function saveCart(cart) {
    localStorage.setItem("kentPizzaCart", JSON.stringify(cart));
}

function money(amount) {
    return "$" + Number(amount).toFixed(2);
}

function saveCartUndo() {
    sessionStorage.setItem("previousCart", JSON.stringify(getCart()));
}