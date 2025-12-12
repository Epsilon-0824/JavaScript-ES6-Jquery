var person = {
    firstname : "Thanatorn",
    lastname : "Boontham",
    age : 24,
    fullname : function(){
        return this.firstname + " " + this.lastname
    }
}

console.log(person.firstname)
console.log(person["lastname"])
console.log(person.fullname())

var champion = {
    name : "Yasuo",
    legion : "Ionia",
    skill : {
        Q : "Steel Tempest",
        W : "Wind Wall",
        E : "Sweeping Blade",
        R : "Last Breath"
    }
}

console.log(champion.skill.R)