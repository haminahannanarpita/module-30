class Animal{
    constructor(name, age){
        this.name = name;
        this.age = age
    }
    eat() {
        console.log(`${this.name} is eating`);
    }
}


class Dog extends Animal{
    constructor(name, breed, age){
        super(name, age)
        this.breed = breed;
    }
    

    bark(){
        console.log(`${this.name} is barking`);
    }
}

class Cat{
    constructor(name, color,age){
        this.name = name;
        this.age = age;
        this.color = color;
    }
    eat() {
        console.log(`${this.name} is eating`);
    }

    meow(){
        console.log(`${this.name} is barking`);
    }
}

class Bird{
    constructor(name, species,age){
        this.name = name;
        this.age = age;
        this.species = species;
    }
    eat() {
        console.log(`${this.name} is eating`);
    }

    fly(){
        console.log(`${this.name} is flying`);
    }
}


const dog1 = new Dog('coffee', 'deshi', 1)
dog1.eat()
console.log(dog1)

// const cat1 = new Cat('tea', 'pink', 5)
// cat1.eat()
// console.log(cat1)

// const bird1 = new Bird('kokel', 'black', 10)
// bird1.eat()
// console.log(bird1)