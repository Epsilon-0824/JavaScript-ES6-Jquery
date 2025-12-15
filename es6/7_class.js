class Person{

    constructor(name){
        this.name = name
    }

    sayHi(){
        console.log("my name is " + this.name);
    }

    get gender(){
        return this._gender
    }

    set gender(gender){
        this._gender = gender
    }
}

const p = new Person("Epsilon")
p.sayHi()

p.gender = "male"
console.log(p.gender);