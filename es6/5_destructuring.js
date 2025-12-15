var score = [55, 65, 82]
// var s1 = score[0]
// var s2 = score[1]
// console.log(s1, s2);

const [s1, s2] = score
console.log(s1, s2);

function createUser(){
    return {name : 'Epsilon', age : 24}
}

const {name, age} = createUser()
console.log(name, age);