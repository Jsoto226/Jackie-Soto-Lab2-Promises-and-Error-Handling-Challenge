// console.log("Lab 2 is running");

import { fetchProductCatalog } from "./apiSimulator";

fetchProductCatalog()
.then((products) => {
    console.log("Product catalog:", products);
})
.catch((error: Error) => {
    console.error("Catalog error:", error.message);
});