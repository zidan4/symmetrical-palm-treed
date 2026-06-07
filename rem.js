class Person {
  constructor( name, age, address, employment ) {
    this.name = name;
    this.age = age;
    this.address = address;
    this.employment = employment;
  }

  get name( ) {
    return this.name;
  }

  set name( name ) {
    this.name = name;
  }
}


class Student extends Person {
  constructor( name, age, address, employment, school ) {
    super( name, age, address, employment );
    this.school = school;
  }

  get school( ) {
    return this.school;
  }

  set school( school ) {
    this.school = school;
  }
}

const student = new Student( 'John Doe', 20, '123 Main St', 'Unemployed', 'University of XYZ' );
console.log( student.name ); // John Doe
console.log( student.age ); // 20
console.log( student.address ); // 123 Main St
console.log( student.employment ); // Unemployed
console.log( student.school ); // University of XYZ


class Employee extends Person {
  constructor( name, age, address, employment, company ) {
    super( name, age, address, employment );
    this.company = company;
  }

  get company( ) {
    return this.company;
  }

  set company( company ) {
    this.company = company;
  }
}

const employee = new Employee( 'Jane Smith', 30, '456 Elm St', 'Software Engineer', 'Tech Company' );
console.log( employee.name ); // Jane Smith
console.log( employee.age ); // 30
console.log( employee.address ); // 456 Elm St
console.log( employee.employment ); // Software Engineer
console.log( employee.company ); // Tech Company

