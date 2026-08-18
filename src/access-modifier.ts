// Access modifier

class BkashAccount {
    phone: string
    private balance: number
    private pin: number
    protected history: any = []

    constructor(phone: string, balance: number, pin: number){
        this.phone = phone
        this.balance = balance
        this.pin = pin
    }

    getBalance(pin: number){
        if(this.pin === pin){
            return this.balance
        }
        return "Wrong Pin Number"
    }
}

const bkashAcc = new BkashAccount("+8801607287515", 5000, 1234)

console.log(bkashAcc.getBalance(1234));

