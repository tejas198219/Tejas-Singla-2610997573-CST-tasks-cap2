const foodMenu = [
    { itemId: 101, itemName: "Margherita Pizza", price: 280, isAvailable: true },
    { itemId: 102, itemName: "Veg Burger", price: 150, isAvailable: true },
    { itemId: 103, itemName: "Paneer Tikka", price: 260, isAvailable: true },
    { itemId: 104, itemName: "French Fries", price: 120, isAvailable: true },
    { itemId: 105, itemName: "Chocolate Shake", price: 180, isAvailable: false }
];

const restaurantInfo = {
    name: "SpiceGarden Restaurant",
    city: "Chandigarh",
    discountThreshold: 500
};

const serviceTags = ["Dine-In", "Takeaway", "Home Delivery"];

function renderMenu() {
    const rows = foodMenu.map(function (item) {
        return "<tr><td>" + item.itemId + "</td><td>" + item.itemName + "</td><td>₹" + item.price + "</td><td>" + (item.isAvailable ? "Available" : "Unavailable") + "</td></tr>";
    }).join("");

    document.getElementById("menu-section").innerHTML =
        "<h2>Restaurant Menu</h2>" +
        "<table><thead><tr><th>Item ID</th><th>Item Name</th><th>Price</th><th>Availability</th></tr></thead><tbody>" +
        rows + "</tbody></table>";
}

function displayArrayMethods() {
    const availableFoodNames = foodMenu.filter(function (item) {
        return item.isAvailable;
    }).map(function (item) {
        return item.itemName;
    });

    const itemsBelow200 = foodMenu.filter(function (item) {
        return item.price < 200;
    });

    const availableList = [];
    console.log("Available Food Items (forEach):");
    foodMenu.forEach(function (item) {
        if (item.isAvailable) {
            const line = item.itemName + " - ₹" + item.price;
            console.log(line);
            availableList.push(line);
        }
    });

    const totalMenuValue = foodMenu.reduce(function (total, item) {
        return total + item.price;
    }, 0);

    console.log("Available Food Names (map):", availableFoodNames);
    console.log("Food Items Below ₹200 (filter):", itemsBelow200);
    console.log("Total Menu Value (reduce): ₹" + totalMenuValue);

    const below200Html = itemsBelow200.map(function (item) {
        return "<li>" + item.itemName + " (₹" + item.price + ")</li>";
    }).join("");

    const availableHtml = availableList.map(function (entry) {
        return "<li>" + entry + "</li>";
    }).join("");

    document.getElementById("array-results").innerHTML =
        "<h2>Menu Analysis (Array Utility Methods)</h2>" +
        "<p><strong>Available Food Names (map):</strong> " + availableFoodNames.join(", ") + "</p>" +
        "<p><strong>Items Below ₹200 (filter):</strong></p><ul>" + below200Html + "</ul>" +
        "<p><strong>Available Items &amp; Prices (forEach):</strong></p><ul>" + availableHtml + "</ul>" +
        "<p><strong>Total Value of All Menu Items (reduce):</strong> ₹" + totalMenuValue + "</p>";
}

function placeOrder() {
    let customerName = prompt("Enter customer name:", "Guest");
    if (customerName === null || customerName.trim() === "") {
        customerName = "Guest";
    }

    let itemIdInput = prompt("Enter Food Item ID to order (101, 102, 103, 104, 105):", "101");
    let selectedItemId = Number(itemIdInput);

    let selectedItem = foodMenu.find(function (item) {
        return item.itemId === selectedItemId;
    });

    console.log("Selected Item (find):", selectedItem);

    if (!selectedItem) {
        alert("Food item with ID " + selectedItemId + " was not found.");
        return;
    }

    if (!selectedItem.isAvailable) {
        alert(selectedItem.itemName + " is currently unavailable. Please choose another item.");
        return;
    }

    let quantityInput = prompt("Enter quantity for " + selectedItem.itemName + ":", "2");
    let quantity = Number(quantityInput);

    if (Number.isNaN(quantity) || quantity <= 0) {
        alert("Please enter a valid positive quantity.");
        return;
    }

    let isRegisteredMember = confirm("Are you a registered member of " + restaurantInfo.name + "?");
    let specialNote = null;
    let deliveryTip;

    let totalAmount = 0;
    totalAmount += selectedItem.price * quantity;

    let qualifiesForThreshold = totalAmount >= restaurantInfo.discountThreshold;
    let qualifiesForMemberDiscount = isRegisteredMember && qualifiesForThreshold;

    let discountRate = qualifiesForMemberDiscount ? 0.15 : (qualifiesForThreshold ? 0.05 : 0);
    let discountAmount = totalAmount * discountRate;

    let finalPayableAmount = totalAmount;
    finalPayableAmount -= discountAmount;

    console.log("String (customerName):", customerName, typeof customerName);
    console.log("Number (quantity):", quantity, typeof quantity);
    console.log("Boolean (isRegisteredMember):", isRegisteredMember, typeof isRegisteredMember);
    console.log("Null (specialNote):", specialNote, typeof specialNote);
    console.log("Undefined (deliveryTip):", deliveryTip, typeof deliveryTip);
    console.log("Object (restaurantInfo):", restaurantInfo, typeof restaurantInfo);
    console.log("Array (serviceTags):", serviceTags, typeof serviceTags);

    let memberText = isRegisteredMember ? "Registered Member" : "Non-Registered Customer";

    let summaryText =
        "Order Billing Summary - " + restaurantInfo.name + "\n" +
        "Customer Name: " + customerName + "\n" +
        "Selected Food Item: " + selectedItem.itemName + " (ID: " + selectedItem.itemId + ")\n" +
        "Quantity: " + quantity + "\n" +
        "Total Amount: ₹" + totalAmount.toFixed(2) + "\n" +
        "Membership: " + memberText + "\n" +
        "Discount Received (" + (discountRate * 100) + "%): ₹" + discountAmount.toFixed(2) + "\n" +
        "Final Payable Amount: ₹" + finalPayableAmount.toFixed(2);

    alert(summaryText);

    document.getElementById("order-summary").innerHTML =
        "<h2>Latest Order Summary</h2>" +
        "<p><strong>Customer Name:</strong> " + customerName + "</p>" +
        "<p><strong>Selected Food Item:</strong> " + selectedItem.itemName + " (ID: " + selectedItem.itemId + ")</p>" +
        "<p><strong>Unit Price:</strong> ₹" + selectedItem.price + "</p>" +
        "<p><strong>Quantity:</strong> " + quantity + "</p>" +
        "<p><strong>Total Order Amount:</strong> ₹" + totalAmount.toFixed(2) + "</p>" +
        "<p><strong>Membership Status:</strong> " + memberText + "</p>" +
        "<p><strong>Discount Received (" + (discountRate * 100) + "%):</strong> ₹" + discountAmount.toFixed(2) + "</p>" +
        "<p class=\"final-total\">Final Payable Amount: ₹" + finalPayableAmount.toFixed(2) + "</p>";
}

renderMenu();
displayArrayMethods();

document.getElementById("order-btn").addEventListener("click", placeOrder);
window.addEventListener("load", placeOrder);
