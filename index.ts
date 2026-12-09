// console.log("Lab 2 is running");

import { fetchProductCatalog, fetchProductReviews, fetchSalesReport } from "./apiSimulator";

fetchProductCatalog()
.then((products) => {
    console.log("Product catalog:", products);
    console.log("Products IDs for reviews:", products.map((product) => product.id));
    // products.map((product) => {
    //     console.log("I would request reviews for:", product.id);
    // });
    const reviewRequests= products.map((product) => {
        return fetchProductReviews(product.id)
        .then((reviews) => {
            console.log(`Reviews for Product ${product.id}:`, reviews);
        })
        .catch((error: Error) => {
            console.error(`Review error for product.id ${product.id}:`, error.message); 
        });
    });

    return Promise.all(reviewRequests);
})
.then(() => {
    return fetchSalesReport()
    .then((report) => {
        console.log("Sales report:", report);
    })
    .catch((error: Error) => {
        // console.error("Sales report error:", error.message);
        console.error("Sales report error:", error.name, "-", error.message);
    });
})

    .catch((error: Error) => {
        console.error("Catalog error:", error.name, "-", error.message);
    })
    .finally(() => {
        console.log("Dashboard requests finished.");
    });

// fetchProductReviews(1)
// .then((reviews) => {
//     console.log("Reviews for product 1:", reviews);
// })
// .catch((error: Error) => {
//     console.error("Review error:", error.message);
// });

// fetchSalesReport()
// .then((report) => {
//     console.log("Sales report:", report);
// })
// .catch((error: Error) => {
//     console.error("Sales report error:", error.message);
// });