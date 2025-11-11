const aboutMe = `
Hi, I'm Keanu!
I love coding:
Im 19 years old
I live in South Africa
`;

console.log(aboutMe);


function makeCard(name, age, country) {
  return `
    <div class="user-card">
      <h2>${name}</h2>
      <p>Age: ${age}</p>
      <p>Country: ${country}</p>
    </div>
  `;
}

let myCard = makeCard("Keanu Visagie", 19, "South Africa");
console.log(myCard);

function add(a, b) {
  return a + b;
}

const addArrow = (a, b) => a + b;
console.log(addArrow(5, 7));

const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(num => num * 2);
const evens = numbers.filter(num => num % 2 === 0);
const sum = numbers.reduce((total, num) => total + num, 0);

console.log("Doubled:", doubled);
console.log("Evens:", evens);
console.log("Sum:", sum);