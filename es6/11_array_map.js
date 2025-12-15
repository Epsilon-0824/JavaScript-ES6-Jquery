const array = [1, 2, 3]
const newArray = array.map(n => n * 2)

console.log(newArray)

const champion = [
    {name : 'Yasuo'},
    {name : 'Yone'}
]

const champion_name = champion.map(c => c.name)
console.log(champion_name)

const fruits = ['banana', 'apple', 'mango']

const resultFruit = fruits.map((e, i) => {
    return `Day ${i + 1} eat ${e}`
})

console.log(resultFruit)