// Tea shop

class TeaShop {
    title: string
    soldItem:any = []

    constructor(title:string){
        this.title = title
    }

    buy(name: string, price: number){
        this.soldItem.push({name, price})
    }

    totalSold(){
        const total = this.soldItem.reduce((acc, items) => acc + items.price, 0)
        return total
    }
}

const shop1 = new TeaShop("Tea Shop")
shop1.buy("Tea", 10)
shop1.buy("Cake", 15)

console.log(shop1);