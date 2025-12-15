const a = 'yes'

const ap = new Promise((resolve, reject) => {
    console.log('Loading...')
    setTimeout(() => {
        // resolve('ok')
        reject('cancel')
    }, 2000);
})

console.log(a)
console.log(ap)

ap.then(e => {
    return `My answer is ${e}`
})
.then(e => {
    console.log(e)
})
.catch(e => {
    console.log(e)
})