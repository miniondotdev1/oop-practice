// Getter & Setter

class User{
    private _name: string
    private _age: number
    private _email: string

    constructor(name: string, age: number, email: string){
        this._name = name
        this._age = age
        this._email = email
    }

    get age(){
        return this._age;
    }

    set age(value: number){
        if(value < 0 || value > 100){
            throw new console.error(('Age is not valid'));
        }
        this._age = value
    }
}

// instantiate 
const user = new User("Abut", 27, "abull@gmail.com")

console.log(user.age);