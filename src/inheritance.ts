// inheritance

class User {
  private _name: string;
  private _age: number;
  private _email: string;

  constructor(name: string, age: number, email: string) {
    this._name = name;
    this._age = age;
    this._email = email;
  }

  get age() {
    return this._age;
  }

  set age(value: number) {
    if (value < 0 || value > 100) {
      throw new Error("Age is not valid");
    }
    this._age = value;
  }
}

class Student extends User{
  private _fee: number;

  constructor(name: string, age: number, email: string, fee: number){
    super(name, age, email)
    this._fee = fee
  }
}


// instantiate
const user = new User("Abut", 27, "abull@gmail.com");
const student = new Student("Rafi", 16, "rafi@gmail.com", 4500)

console.log(student.age);



