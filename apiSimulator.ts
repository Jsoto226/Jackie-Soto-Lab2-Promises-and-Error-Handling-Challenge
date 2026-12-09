class NetworkError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "NetworkError";
    }
}

class DataError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "DataError";
    }
}

interface Product {
    id: number;
    name: string;
    price: number;
}

export function fetchProductCatalog(): Promise<Product[]> {
    console.log("Fetching product catalog...");

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.8) {
                resolve([
                    {id: 1, name: "Laptop", price: 1200 },
                    {id: 2, name: "Headphones", price: 200 }
                ]);
            } else {
                reject (new NetworkError("Failed to fetch product catalog"));
            }
        }, 1000);
    });
}

interface Review {
    productId: number;
    rating: number;
    comment: string;
}

export function fetchProductReviews(productId: number): Promise<Review[]> {
    console.log(`Fetching reviews for product ${productId}...`);

    return new Promise ((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.8) {
                resolve([
                    { productId, rating: 5, comment: "Works as expected!"},
                    { productId, rating: 4, comment: "Good value for the price"}
                ]);
            } else {
                reject(new NetworkError(`Failed to fetch reviews for product ID ${productId}`));
            }
        }, 1500);
    });
}

interface SalesReport {
    totalSales: number;
    unitsSold: number;
    averagePrice: number;
}

export function fetchSalesReport(): Promise<SalesReport> {
    console.log("Fetching sales report...");

    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.8) {
                const report: Partial<SalesReport> = {
                    totalSales: 1400,
                    unitsSold: 2,
                    averagePrice: 700
                };
                const { totalSales, unitsSold, averagePrice } = report;

                if (totalSales === undefined || unitsSold === undefined || averagePrice === undefined) {
                    reject(new DataError( "Sales report is missing a required field"));
                    return;
                }

                resolve ({ totalSales, unitsSold, averagePrice});
                // resolve({
                //     totalSales: 1400,
                //     unitsSold: 2,
                //     averagePrice: 700
                // });
            } else {
                reject(new NetworkError("Failed to fetch sales report"));
            }
        }, 1000);
    });
}