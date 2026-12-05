const form = document.getElementById("preorder-form");
const previousOrders = document.getElementById("previous-orders");

const STORAGE_KEY = "northStarBakeryOrders";
const DATE_STORAGE_KEY = "northStarBakeryOrderDates";

function validateForm() {
    const name = document.getElementById("name");
    const itemDetails = document.getElementById("item-details");

    const nameError = document.getElementById("name-error");
    const detailsError = document.getElementById("item-details-error");

    const nameValue = name.value.trim();
    const details = itemDetails.value.trim();

    
    nameError.textContent = "";
    detailsError.textContent = "";

    let valid = true;

    
    if (nameValue.length < 2) {
        nameError.textContent = "Please enter a name with at least 2 characters.";
        valid = false;
    }

    
    if (details.length < 5) {
        detailsError.textContent = "Please enter at least 5 characters.";
        valid = false;
    }

    if (!valid) {
        if (nameValue.length < 2) {
            name.focus();
        } else {
            itemDetails.focus();
        }
    }

    return valid;
}

function loadOrders() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function saveOrder(itemDetails, pickupDate) {
    const orders = loadOrders();

    const orderDates = JSON.parse(localStorage.getItem(DATE_STORAGE_KEY)) || [];

    orders.push(itemDetails);
    orderDates.push(pickupDate);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
    localStorage.setItem(DATE_STORAGE_KEY, JSON.stringify(orderDates));
}

function displayOrders() {
    const orders = loadOrders();
    const orderDates = JSON.parse(localStorage.getItem(DATE_STORAGE_KEY)) || [];

    previousOrders.innerHTML = "";

    if (orders.length === 0) {
        previousOrders.innerHTML = "<li>No previous orders found.</li>";
        return;
    }

    orders.forEach((order, index) => {
        const listItem = document.createElement("li");

        listItem.textContent = order + " - Pickup Date: " + (orderDates[index] || "Not available");

        previousOrders.appendChild(listItem);
    });
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!validateForm()) {
        return;
    }

    const requestType = document.getElementById("request-type").value;
    const itemDetails = document.getElementById("item-details").value.trim();
    const pickupDate = document.getElementById("pickup-date").value;

    if (requestType === "preorder") {
        saveOrder(itemDetails, pickupDate);
        displayOrders();
    }

    form.reset();
});

displayOrders();