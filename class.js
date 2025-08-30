/**
 * class ---> template 
 * object
 * method - a special type of function
 */


class Player {

    constructor(name, age){
        this.name = name;
        this.age = age;
        this.location = 'bangladesh'
        // console.log('call the constructor mathod', name)
    }
    goal(){
        console.log('score a goal')
    }
    getTeamName(){
        return 'FCB'
    }
}
const player1 = new Player('tomas', 33)
const player2 = new Player('moga santo', 11)
// player1.goal()
player1.getTeamName()
console.log(player1)
console.log(player2)
