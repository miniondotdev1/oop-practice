// Polymorphism

class Shape{
    area(): number{
        return 0
    }
}

class Circle extends Shape{
    radius: number

    constructor(radius: number){
        super()
        this.radius = radius
    }

    area(): number {
        return 3.1416 * (this.radius * this.radius)
    }
}

class Rectangle extends Shape{
    height: number
    weight: number
    constructor(height: number, weight: number){
        super()
        this.height = height
        this.weight = weight
    }

    area(): number {
        return this.height * this.weight
    }
}

const circle = new Circle(5)
const rectangle = new Rectangle(4, 5)


console.log(circle.area());
console.log(rectangle.area());