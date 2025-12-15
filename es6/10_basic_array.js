//join array
const numbers = [10, 20, 30 ,40]
console.log(numbers.join());

let result = 0
for(let i = 0; i < numbers.length; i++){
    result += numbers[i]
}

console.log(result)

//reduce array
const resultData = numbers.reduce((sum, numbers) => {
    return sum + numbers
}, 0)
console.log(resultData)

//concat array
const myarr1 = [5, 6, 7]
const myarr2 = [8, 9, 10]

const myResult = myarr1.concat(myarr2)
console.log(myResult)

//push array
const mutate = ['red', 'green']
const count = mutate.push('blue')
console.log(mutate)

//pop array
const pop = mutate.pop()
console.log(mutate)
console.log(pop)

//shift array
const shift = mutate.shift()
console.log(mutate)
console.log(shift)

//unshift array
const unshift = mutate.unshift('red')
mutate.unshift('yellow')
console.log(mutate)
console.log(unshift)

//splice array
const mutate_arr = ['red', 'green', '0', '1', 'blue']
const spliced = mutate_arr.splice(2, 2, 'white', 'pink')

console.log(mutate_arr)
console.log(spliced)

//slice array
const mutate_arr1 = ['red', 'green', '0', '1', 'blue']
const sliced = mutate_arr1.slice(1, 2)

console.log(sliced)

//avoid array mutation
const fruits = ['banana', 'apple', 'mango']
// const newFruit = [
//     ...fruits.slice(0, 1),
//     'strawberry',
//     ...fruits.slice(1)
// ]

// console.log(newFruit)
// console.log(fruits)

const newFruit = [
    ...fruits.slice(0, 1),
    ...fruits.slice(2)
]

console.log(newFruit)

//foreach
const num_arr = ['one', 'two', 'three']
num_arr.forEach(result => {
    console.log(result)
})

//for of
for(const v of num_arr){
    if(v == 'two'){
        continue
    }
    console.log(v)
}

//search
const num_arrays = [1, 4, 8, 10, 8, 11, 12]
const index = num_arrays.indexOf(10)

console.log(index)

//find index
const found = num_arrays.findIndex(e => e % 4 == 0)
console.log(found)
