const cart = [];
const cartPanel = document.querySelector('.cart-panel');
const backdrop = document.querySelector('.backdrop');
const cartItems = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');
const itemSelect = document.getElementById('item-select');

function formatPrice(price) {
    return `₹${price.toLocaleString('en-IN')}`;
}

function renderCart() {
    cartCount.textContent = cart.length;

    cartTotal.textContent = formatPrice(
        cart.reduce((sum, item) => sum + item.price, 0)
    );

    if (cart.length) {
        cartItems.innerHTML = cart
            .map(
                (item, index) => `
                    <div class="cart-item">
                        <span>
                            <strong>${item.name}</strong><br>
                            ${formatPrice(item.price)}
                        </span>
                        <button class="remove-item" data-index="${index}">
                            Remove
                        </button>
                    </div>
                `
            )
            .join('');
    } else {
        cartItems.innerHTML =
            '<p class="empty-cart">Your bag is waiting for its first great fit.</p>';
    }

    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', () => {
            cart.splice(Number(button.dataset.index), 1);
            renderCart();
        });
    });
}

function toggleCart(open) {
    cartPanel.classList.toggle('open', open);
    backdrop.classList.toggle('show', open);
    cartPanel.setAttribute('aria-hidden', String(!open));
}

document.querySelectorAll('.add-button').forEach(button => {
    button.addEventListener('click', () => {
        cart.push({
            name: button.dataset.name,
            price: Number(button.dataset.price)
        });

        itemSelect.value = button.dataset.name;
        renderCart();
        toggleCart(true);
    });
});

document.querySelector('.cart-button').addEventListener('click', () => {
    toggleCart(true);
});

document.querySelector('.close-cart').addEventListener('click', () => {
    toggleCart(false);
});

backdrop.addEventListener('click', () => {
    toggleCart(false);
});

document.querySelector('.checkout-button').addEventListener('click', () => {
    toggleCart(false);
});

document.querySelector('.menu-toggle').addEventListener('click', event => {
    const nav = document.querySelector('.nav-links');
    const open = nav.classList.toggle('open');
    event.currentTarget.setAttribute('aria-expanded', String(open));
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('.nav-links').classList.remove('open');
    });
});

document.getElementById('order-form').addEventListener('submit', event => {
    event.preventDefault();

    const form = event.currentTarget;
    const name = new FormData(form).get('name');

    document.getElementById('form-message').textContent =
        `Thank you, ${name}! Your order has been placed.`;

    form.reset();
});