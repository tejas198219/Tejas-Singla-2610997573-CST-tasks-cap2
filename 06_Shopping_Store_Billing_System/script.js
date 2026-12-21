const storeDetails = {
    name: "ValueMart Retail Store",
    currency: "₹",
    minPurchaseForDiscount: 2000
};

const availableCategories = ["Electronics", "Groceries", "Clothing", "Home Essentials"];

function generateBill() {
    let customerName = prompt("Enter customer name:", "Guest");
    if (customerName === null || customerName.trim() === "") {
        customerName = "Guest";
    }

    let amountInput = prompt("Enter total purchase amount (₹):", "2500");
    let purchaseAmount = Number(amountInput);

    if (Number.isNaN(purchaseAmount) || purchaseAmount < 0) {
        alert("Invalid purchase amount entered. Please enter a valid non-negative number.");
        return;
    }

    let isPremiumMember = confirm("Is the customer a premium member?");
    let couponCode = null;
    let rewardPoints;

    let discountAmount = 0;
    let finalPayableAmount = 0;
    let meetsMinimumPurchase = purchaseAmount >= storeDetails.minPurchaseForDiscount;
    let qualifiesForPremiumDiscount = isPremiumMember && meetsMinimumPurchase;

    let discountRate = qualifiesForPremiumDiscount ? 0.20 : (meetsMinimumPurchase ? 0.10 : 0);

    discountAmount = purchaseAmount * discountRate;
    finalPayableAmount = purchaseAmount;
    finalPayableAmount -= discountAmount;

    let membershipStatus = isPremiumMember ? "Premium Member" : "Regular Member";

    let summaryText =
        "Billing Summary - " + storeDetails.name + "\n" +
        "Customer Name: " + customerName + "\n" +
        "Purchase Amount: ₹" + purchaseAmount.toFixed(2) + "\n" +
        "Membership Status: " + membershipStatus + "\n" +
        "Discount Rate: " + (discountRate * 100) + "%\n" +
        "Discount Received: ₹" + discountAmount.toFixed(2) + "\n" +
        "Final Payable Amount: ₹" + finalPayableAmount.toFixed(2);

    alert(summaryText);

    const summaryDiv = document.getElementById("summary");
    summaryDiv.innerHTML =
        "<p><strong>Store:</strong> " + storeDetails.name + "</p>" +
        "<p><strong>Customer Name:</strong> " + customerName + "</p>" +
        "<p><strong>Purchase Amount:</strong> ₹" + purchaseAmount.toFixed(2) + "</p>" +
        "<p><strong>Membership Status:</strong> " + membershipStatus + "</p>" +
        "<p><strong>Eligible for Discount (>= ₹2000):</strong> " + meetsMinimumPurchase + "</p>" +
        "<p><strong>Discount Rate:</strong> " + (discountRate * 100) + "%</p>" +
        "<p><strong>Discount Received:</strong> ₹" + discountAmount.toFixed(2) + "</p>" +
        "<p class=\"highlight\">Final Payable Amount: ₹" + finalPayableAmount.toFixed(2) + "</p>";

    console.log("String (customerName):", customerName, typeof customerName);
    console.log("Number (purchaseAmount):", purchaseAmount, typeof purchaseAmount);
    console.log("Boolean (isPremiumMember):", isPremiumMember, typeof isPremiumMember);
    console.log("Null (couponCode):", couponCode, typeof couponCode);
    console.log("Undefined (rewardPoints):", rewardPoints, typeof rewardPoints);
    console.log("Object (storeDetails):", storeDetails, typeof storeDetails);
    console.log("Array (availableCategories):", availableCategories, typeof availableCategories);
}

document.getElementById("bill-btn").addEventListener("click", generateBill);
window.addEventListener("load", generateBill);
