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
                reject (new Error("Failed to fetch product catalog"));
            }
        }, 1000);
    });
}