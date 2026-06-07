
function Person( name, age, address, employment ) {
  this.name = name;
  this.age = age;
  this.address = address;
  this.employment = employment;
}

Person.prototype.getName = function( ) { 
  return this.name;
}

function Student( name, age, address, employment, school ) {
  Person.call( this, name, age, address, employment );
  this.school = school;
}

let student = new Student( 'John Doe', 20, '123 Main St', 'Unemployed', 'University of XYZ' );
console.log( student.name ); // John Doe
console.log( student.age ); // 20
console.log( student.address ); // 123 Main St
console.log( student.employment ); // Unemployed
console.log( student.school ); // University of XYZ

const student2 = new Student( 'Jane Smith', 22, '456 Elm St', 'Part-time Job', 'College of ABC' );
console.log( student2.name ); // Jane Smith
console.log( student2.age ); // 22
console.log( student2.address ); // 456 Elm St
console.log( student2.employment ); // Part-time Job
console.log( student2.school ); // College of ABC


const student3 = Object.create( student );
student3.name = 'Alice Johnson';
student3.age = 19;
student3.address = '789 Oak St';
student3.employment = 'Intern';
student3.school = 'Institute of DEF';

console.log( student3.name ); // Alice Johnson
console.log( student3.age ); // 19
console.log( student3.address ); // 789 Oak St
console.log( student3.employment ); // Intern
console.log( student3.school ); // Institute of DEF