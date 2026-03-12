export class ProductModel {
    constructor(productId: number, name: string, price: number) {
        this.productID = productId;
        this.name = name;
        this.price = price;
    }

    productID: number;
    name: string;
    price: number;
}