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

//offline/online states

let statusTimer = null;

function showStatusBanner(message, color, autoHideMs) {
    let banner = document.getElementById("statusBanner");

    if (!banner) {
        banner = document.createElement("div");
        banner.id = "statusBanner";
        banner.style.cssText = "position:fixed;bottom:0;left:0;right:0;padding:12px;text-align:center;color:white;font-weight:bold;";
        document.body.appendChild(banner);
    }

    clearTimeout(statusTimer);

    banner.style.backgroundColor = color;
    banner.textContent = message;
    banner.hidden = false;

    if (autoHideMs) {
        statusTimer = setTimeout(function () {
            banner.hidden = true;
        }, autoHideMs);
    }
}

function showOfflineBanner() {
    showStatusBanner("You are offline. Showing saved data.", "#b3261e");
}

function showOnlineBanner() {
    let time = new Date().toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit"
    });

    showStatusBanner("Back online at " + time + ".", "#1e6b34", 4000);
}
window.addEventListener("offline", showOfflineBanner);
window.addEventListener("online", showOnlineBanner);

if (!navigator.onLine) {
    showOfflineBanner();
}