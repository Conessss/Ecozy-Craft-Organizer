let cartCount = 0;

// Smooth scroll
function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: "smooth"
    });
}

// Calculate total price
function calculateTotal() {
    let size = document.getElementById("size").value;
    let quantity = document.getElementById("quantity").value;
    let price = 0;

    if (size === "Small") price = 199;
    if (size === "Medium") price = 299;
    if (size === "Large") price = 399;

    let total = price * quantity;

    document.getElementById("totalPrice").innerText = total;
}

// Add to cart
function addToCart() {
    cartCount++;
    document.getElementById("cartCount").innerText = cartCount;
    document.getElementById("orderMessage").innerText =
        "✔ Item added to cart!";
}

// Contact form validation
function sendMessage() {
    let name = document.getElementById("name").value;

    if (name === "") {
        document.getElementById("contactMessage").innerText =
            "⚠ Please enter your name.";
    } else {
        document.getElementById("contactMessage").innerText =
            "✔ Thank you " + name + "! We will contact you soon.";
    }
}

// Dark mode toggle
function toggleDarkMode() {
    document.body.classList.toggle("dark");
}
