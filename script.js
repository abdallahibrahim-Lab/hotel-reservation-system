function selectCategory(categoryName) {
    alert("You have selected the " + categoryName + " category!");
}

function calculateTotal() {
    const roomType = document.getElementById("roomType").value;
    const nights = document.getElementById("nights").value;
    let pricePerNight = 0;

    if (roomType === "deluxe") {
        pricePerNight = 150;
    } else if (roomType === "royal") {
        pricePerNight = 400;
    }

    const total = pricePerNight * nights;
    document.getElementById("totalDisplay").innerText = "Total Price: $" + total;
}

function confirmBooking() {
    const total = document.getElementById("totalDisplay").innerText;
    if (total === "Total Price: $0" || total === "") {
        alert("Please select a room and number of nights first.");
    } else {
        alert("Booking Confirmed! " + total);
    }
}