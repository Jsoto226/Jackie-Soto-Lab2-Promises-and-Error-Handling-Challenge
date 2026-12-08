// console.log("Lab 2 is running");

import { fetchProductCatalog, fetchProductReviews } from "./apiSimulator";

fetchProductCatalog()
.then((products) => {
    console.log("Product catalog:", products);
})
.catch((error: Error) => {
    console.error("Catalog error:", error.message);
});

fetchProductReviews(1)
.then((reviews) => {
    console.log("Reviews for product 1:", reviews);
})
.catch((error: Error) => {
    console.error("Review error:", error.message);
});