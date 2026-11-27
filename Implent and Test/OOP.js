// Create a parent class called Person.

// Requirements:

// Constructor accepts name and age.
// Add a method called introduce().
// Create two child classes:

// Student
// Add a studentId property.
// Add a method called study().
// Override introduce().
// Teacher
// Add a subject property.
// Add a method called teach().
// Override introduce().
// Use super.introduce() inside the overridden method.
// Challenges:

// Create multiple students and teachers.
// Create a third class called TeachingAssistant that extends Student.
// Make sure all constructors initialize the correct properties.


class Person{
    constructor(name , age){
        this.n = name, 
        this.a = age
    }
    introduce (){
        console.log(`Hi 👋 my name is ${this.n} and my age is ${this.a}`)
    }
}

class Student extends Person{
    constructor(name , age,studentId){
        super(name , age)
        this.id = studentId
    }
    study(){
        console.log(`this student ${this.n} with id :${this.id} is studying now`)
    }
    introduce (){
           super.introduce();

        console.log(`My student ID is: ${this.id}`);
    }
    // Use super.introduce() inside the overridden method. ------> how ??

}

class Teacher extends Person{
    constructor(name , age,subject){
        super(name , age)
        this.subject = subject
    }
    study(){
        console.log(`this student ${this.n} with id :${this.id} is studying now`)
    }
    introduce (){
         super.introduce();

        console.log(`My Subject is ${this.subject}`)
    }
    // Use super.introduce() inside the overridden method. ------> how ??

}

const p1 = new Person("Yasmeen",18)
const student1 = new Student("Yasmeen Ahmed",18,12220422)
const teacher1 = new Teacher("Yahiaa",45,"biology")

console.log(p1)
console.log(student1)
console.log(teacher1)
p1.introduce()
student1.introduce()
teacher1.introduce()