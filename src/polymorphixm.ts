// Polymorphism

class Animal {
    private _name: string

    constructor(name){
        this._name = name
    }

    makeSound():void{
        console.log("Animal can make sound");
    }
}

class Cat extends Animal{

}

const cat = new Cat("Billu")

cat.makeSound()