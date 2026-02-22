export interface Category {
    _id: string;
    name: string;
    image_uri: string;
    products: Product[];
    createdAt: string;
    updatedAt: string;
}

export interface Product {
    _id: string;
    name: string;
    image_uri: string;
    price: number;
    ar_uri?: string;
    description?: string;
    category: string | Category;
    createdAt: string;
    updatedAt: string;
}

export interface OrderItem {
    _id: string;
    product: Product;
    quantity: number;
}

export interface Order {
    _id: string;
    user: User;
    deliveryDate: string;
    address?: string;
    items: OrderItem[];
    status:
        | "Order Placed"
        | "Shipping"
        | "Out for Delivery"
        | "Delivered"
        | "Cancelled";
    createdAt: string;
    updatedAt: string;
}

export interface User {
    _id: string;
    phone: string;
    address?: string;
    createdAt: string;
    updatedAt: string;
}

export interface Transaction {
    _id: string;
    user: string | User;
    order?: string | Order;
    paymentId: string;
    orderId: string;
    status: "Success" | "Failed" | "Pending";
    amount: number;
    createdAt: string;
    updatedAt: string;
}
