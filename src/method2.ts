class MobileDokan {
    product: string
    productItems: any = []

    constructor(product: string){
        this.product = product
    }

    buyProduct(productName: string, productPrice: number){
        this.productItems.push({productName, productPrice})
    }
}

const productItem1 = new MobileDokan("IPhone")
productItem1.buyProduct("Samsung", 12000)

console.log(productItem1);