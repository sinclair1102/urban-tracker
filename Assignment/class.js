class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    return `Hi, I'm ${this.name}, ${this.age} years old.`;
  }
}

class Student extends Person {
  constructor(name, age, course) {
    super(name, age);
    this.course = course;
  }

  study() {
    return `${this.name} is studying ${this.course}.`;
  }
}

// Example
const s1 = new Student("Alice", 21, "JavaScript");
console.log(s1.greet());
console.log(s1.study());
