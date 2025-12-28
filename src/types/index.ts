export interface Product {
    id: string;
    name: string;
    category: string;
    price: number;
    image: any; // Using 'any' for require() images, or string for URI
    description: string;
    specs: {
        [key: string]: string;
    };
    discount?: number;
}

export interface CartItem extends Product {
    quantity: number;
}

export interface Category {
    id: string;
    name: string;
}
