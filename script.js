let customer = {
    name: "Asmaa",
    age: 20
};


const products = [

    {
        name: "Chocolate Latte",
        price: 80,
        category: "Hot",
        image: "product1.jpeg"
    },

    {
        name: "Mocha Latte",
        price: 85,
        category: "Hot",
        image: "product2.jpg"
    },

    {
        name: "Coffee Latte",
        price: 90,
        category: "Hot",
        image: "product3.jpg"
    },

    {
        name: "Hazelnut Latte",
        price: 95,
        category: "Hot",
        image: "product4.jpg"
    }
];


const productsContainer = document.getElementById("productsContainer");

for (let i = 0; i < products.length; i++) {

    const product = products[i];

    productsContainer.innerHTML += `
        <div class="product-card">

            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>

            <h3>${product.name}</h3>

            <div class="rating">
                <span>★</span>
                <span>4.9</span>
                <small>(360 reviews)</small>
            </div>

            <p class="product-description">
                Lorem ipsum dolor sit amet consectetur.
                Scelerisque urna vel sit dolor fringilla.
            </p>

            <div class="product-bottom">
                <p class="product-price">$${product.price}</p>

                <button class="choose-button" onclick="chooseCoffee(${i})">
                    +
                </button>
            </div>

        </div>
    `;
}

let selectedCoffee = null;
let selectedSize = "";
let finalPrice = 0;
let quantity = 0;

function chooseCoffee(index) {

    selectedCoffee = products[index];

    document.getElementById("coffeeName").textContent =
        selectedCoffee.name;

    document.getElementById("coffeePrice").textContent =
        "Price: $" + selectedCoffee.price;

    document.getElementById("coffeeCategory").textContent =
        "Category: " + selectedCoffee.category;
}


function chooseSize(size) {

    let extraPrice;

    switch (size) {

        case "Small":
            extraPrice = 0;
            break;

        case "Medium":
            extraPrice = 10;
            break;

        case "Large":
            extraPrice = 20;
            break;

        default:
            extraPrice = 0;
    }
    
    finalPrice = calculatePrice(selectedCoffee.price , extraPrice);
    selectedSize = size;
    
    let priceCategory;

    if (finalPrice < 70) {
        priceCategory = "Budget";
    } else if (finalPrice <= 100) {
        priceCategory = "Regular";
    } else {
        priceCategory = "Premium";
    }

    document.getElementById("sizePrice").textContent ="Size: " + size + " | Final Price: $" + finalPrice;
    document.getElementById("priceCategory").textContent ="Price Category: " + priceCategory;


    return extraPrice;
}


function calculatePrice(coffeePrice, sizePrice) {

    const finalPrice = coffeePrice + sizePrice;

    return finalPrice;
}

function chooseQuantity() {

    let attempts = 0;

    do {

        quantity = Number(prompt("How many cups would you like?"));
        attempts++;

        if (quantity <= 0 || isNaN(quantity)) {
            console.log("Invalid quantity. Try again.");
        }

    } while ((quantity <= 0 || isNaN(quantity)) && attempts < 3);

    if (quantity > 0 && !isNaN(quantity)) {

        document.getElementById("quantityResult").textContent =
            "Quantity: " + quantity;

    } else {

        document.getElementById("quantityResult").textContent =
            "Quantity: Not selected";

    }

    return quantity;
}

function prepareOrder() {

    let cup = 1;

    while (cup <= quantity) {

        console.log("Preparing cup " + cup);

        cup++;
    }

    console.log("All cups are ready!");
}


function showOrderSummary() {

    if (selectedCoffee === null) {
        alert("Please choose a coffee first.");
        return;
    }

    if (selectedSize === "") {
        alert("Please choose a size first.");
        return;
    }

    if (quantity <= 0) {
        alert("Please choose a valid quantity.");
        return;
    }

    const totalPrice = finalPrice * quantity;

    document.getElementById("summaryCustomer").textContent =
        "Customer: " + customer.name;

    document.getElementById("summaryCoffee").textContent =
        "Coffee: " + selectedCoffee.name;

    document.getElementById("summarySize").textContent =
        "Size: " + selectedSize;

    document.getElementById("summaryQuantity").textContent =
        "Quantity: " + quantity;

    document.getElementById("summaryPrice").textContent =
        "Price per cup: $" + finalPrice;

    document.getElementById("summaryTotal").textContent =
        "Total: $" + totalPrice;

    prepareOrder();
}