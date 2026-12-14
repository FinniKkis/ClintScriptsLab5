const catalog = document.querySelector("#catalog");

function createCard(product) {
    return `
        <article class="card">
            <div class="swatch" style="background-color: ${product.color}"></div>
            <div class="info">
                <span>${product.category}</span>
                <h2>${product.name}</h2>
                <strong>${product.price} ₽</strong>
            </div>
        </article>
    `;
}

export function showProducts(products) {
    if (products.length === 0) {
        catalog.innerHTML = '<p class="empty">Товары не найдены</p>';
        return;
    }

    catalog.innerHTML = products.map(createCard).join("");
}
