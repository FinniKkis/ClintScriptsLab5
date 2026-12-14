import { products } from "./data.js";
import { showProducts } from "./ui.js";

const search = document.querySelector("#search");
const category = document.querySelector("#category");
const sort = document.querySelector("#sort");
const reset = document.querySelector("#reset");

function updateCatalog() {
    const query = search.value.trim().toLowerCase();

    const result = products.filter(product => {
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesCategory = category.value === "" || product.category === category.value;
        return matchesName && matchesCategory;
    });

    if (sort.value === "asc") {
        result.sort((a, b) => a.price - b.price);
    } else if (sort.value === "desc") {
        result.sort((a, b) => b.price - a.price);
    }

    showProducts(result);
}

search.addEventListener("input", updateCatalog);
category.addEventListener("change", updateCatalog);
sort.addEventListener("change", updateCatalog);

reset.addEventListener("click", () => {
    search.value = "";
    category.value = "";
    sort.value = "";
    updateCatalog();
});

updateCatalog();
