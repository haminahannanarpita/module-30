class Vehicle{
    #tin
    constructor (type, price, brand){
        this.type = type
        this.price = price
        this.brand = brand
        this.#tin = '12412AABE'
    }
    getTin(){
        return this.#tin;
    }
    getThis(){
        console.log(this)
    }
    getPrice(){
        return this.price
    }
}

const car1 = new Vehicle('car', 500000)
// console.log(car1.#tin)
const toyota = new Vehicle('car',1000000, 'Toyota')
// console.log(toyota.getPrice())
// car1.getThis()

const student = {
    name: 'abul',
    age: 12,
    score: 10000
    getScore: function(){
        console.log(this)
    }
}