const students =[
        {id: 1, name: 'abul', marks: 50},
        {id: 2, name: 'kabul', marks: 60},
        {id: 3, name: 'mabul', marks: 80},
        {id: 4, name: 'nabul', marks: 90},
]
 
const names = students.map(student => student.name)
const marks = students.map(student => student.marks * 0.75)

const goodStudents = students.filter(student => student.marks > 60)
const goodStudent = students.find(student => student.marks > 60)

console.log(names)
console.log(marks)
console.log(goodStudents)
console.log(goodStudent)