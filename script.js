const cartIcon = document.querySelector("#openCart");
const cart = document.querySelector(".shop");
const closeCart = document.querySelector("#card-close");
const cartContent = document.querySelector(".card-content");
const totalPrice = document.querySelector(".total-price");
const cartCount = document.querySelector(".cart-count");
const buyButton = document.querySelector(".btn-buy");
const addButtons = document.querySelectorAll(".add-card");

cartIcon.addEventListener("click", function () {
    cart.classList.add("active");
});

closeCart.addEventListener("click", function () {
    cart.classList.remove("active");
});

function updateCartCount() {
    const items = document.querySelectorAll(".card-box");
    cartCount.innerText = items.length;
}
function updateTotal() {
    const items = document.querySelectorAll(".card-box");
    let total = 0;

    items.forEach(function (item) {
        const price = Number(item.querySelector(".card-price").innerText.replace("$", ""));
        const quantity = Number(item.querySelector(".number").innerText);
        total += price * quantity;
    });

    totalPrice.innerText = "$" + total.toFixed(2);
}

function emptyCartMessage() {
    if (cartContent.children.length === 0) {
        cartContent.innerHTML = `<p class="empty-cart">Your cart is empty.</p>`;
    }
}

emptyCartMessage();

addButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        cart.classList.add("active");

        const card = this.closest(".card");

        const image = card.querySelector("img").src;
        const title = card.querySelector("h2").innerText;
        const category = card.querySelector(".category").innerText;
        const price = card.querySelector(".price").firstChild.textContent.trim();

        const names = document.querySelectorAll(".product-name");

        for (let i = 0; i < names.length; i++) {

            if (names[i].innerText === title) {
                alert("Product already added.");
                return;
            }

        }

        const empty = document.querySelector(".empty-cart");

        if (empty) {
            empty.remove();
        }

        cartContent.innerHTML += `
        <div class="card-box">

            <img src="${image}" alt="">

            <div class="card-detail">

                <h4 class="product-name">${title}</h4>

                <p class="card-product">${category}</p>

                <span class="card-price">${price}</span>

                <div class="card-quantity">

                    <button class="decrement">-</button>

                    <span class="number">1</span>

                    <button class="increment">+</button>

                </div>

            </div>

            <i class="fa-solid fa-trash remove-item"></i>

        </div>
        `;

        updateCartCount();
        updateTotal();

    });

});
updateCartCount();

updateTotal();
cartContent.addEventListener("click", function (e) {

    if (e.target.classList.contains("increment")) {

        const card = e.target.closest(".card-box");

        const number = card.querySelector(".number");

        let value = Number(number.innerText);

        value++;

        number.innerText = value;

        updateTotal();

    }

    if (e.target.classList.contains("decrement")) {

        const card = e.target.closest(".card-box");

        const number = card.querySelector(".number");

        let value = Number(number.innerText);

        if (value > 1) {

            value--;

            number.innerText = value;

            updateTotal();

        }

    }

    if (e.target.classList.contains("remove-item")) {

        const card = e.target.closest(".card-box");

        card.remove();

        updateCartCount();

        updateTotal();

        emptyCartMessage();

    }

});

buyButton.addEventListener("click", function () {

    const items = document.querySelectorAll(".card-box");

    if (items.length === 0) {

        alert("Your cart is empty.");
        return;

    }

    alert("Thank you for your purchase!");

    cartContent.innerHTML = `<p class="empty-cart">Your cart is empty.</p>`;

    updateCartCount();

    updateTotal();

    cart.classList.remove("active");

});