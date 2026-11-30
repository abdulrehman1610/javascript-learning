class User{
    constructor(username, email, password){
        this.username = username;
        this.email = email;
        this.password = password;
    }

    encryptPassword(){
        return `${this.password}abc`
    }
}

const taha = new User("taha","taha@gmail.com","123")

console.log(taha.encryptPassword());
