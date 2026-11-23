class User {
    constructor(n , p , e){
        this.name=n,
        this._password=p,
        this.email = e
    }
    get password (){
        console.log("Getting password...")
        return this._password
    }
    set password (newP){
        if (newP.length < 8){
            console.log("Password must be at least 8 characters!")
            return
        }
        this._password = newP
    }
}
const user1 = new User(
    "Ahmed",
    "ahmed@example.com",
    "12345678"
);

// Test Getter
console.log(user1.password);

// Test Setter (Invalid)
user1.password = "123";

// Test Setter (Valid)
user1.password = "NewPassword123";

// Test Getter Again
console.log(user1.password);