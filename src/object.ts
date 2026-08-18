
const createStudent = (name:string, age:number, email: string) => {
    const obj = {name, age, email}
    return obj
}

const rafi = createStudent("rafi", 22, "rafi@gmail.com")
const sadia = createStudent("sadia", 18, "sadia@gmail.com")

console.log(rafi, sadia);