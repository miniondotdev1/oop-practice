
// class Student{
//     name: string = "Rafi"
//     email: string = "rafi@gmail.com"
//     age: number = 22
//     marks: number = 100
// }

// // instantiate
// const rafi = new Student()
// console.log(rafi);


// constructor

class Student {
    name:string
    email: string
    age: number
    marks: number

    // cosntructor
    constructor(name:string, email:string, age: number, marks: number){
        this.name = name
        this.email = email
        this.age = age
        this.marks = marks
    }

    getInfo(){
        const info = `Name: ${this.name}\nEmail: ${this.email}`
        return info;
    }
}

// instance
const rafi = new Student("Rafi", "rafi@gmail.com", 22, 100)
console.log(rafi.getInfo());