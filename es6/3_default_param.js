function sayHi(name){
    var name = name || "chai"
    console.log("hi " + name);
}

sayHi()
sayHi("Epsilon")

function sayHello(name = "chai"){
    console.log("hi " + name);
}

sayHello()
sayHello("Epsilon")
