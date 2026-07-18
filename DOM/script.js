// ===============================
// Task 1: Create a List and Append to the Body
// ===============================

const ul = document.createElement("ul");

const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

fruits.forEach(fruit => {
    const li = document.createElement("li");
    li.textContent = fruit;
    ul.appendChild(li);
});

document.body.appendChild(ul);


// ===============================
// Task 2: Create a Paragraph Inside a Div and Append to the Body
// ===============================

const div1 = document.createElement("div");

const paragraph1 = document.createElement("p");
paragraph1.textContent = "This is a paragraph inside a div.";

div1.appendChild(paragraph1);

document.body.appendChild(div1);


// ===============================
// Task 3: Build a Nested Structure and Append to the Body
// ===============================

const div2 = document.createElement("div");

const heading = document.createElement("h1");
heading.textContent = "Welcome to My Website";

const paragraph2 = document.createElement("p");
paragraph2.textContent = "This is a paragraph below the heading.";

div2.appendChild(heading);
div2.appendChild(paragraph2);

document.body.appendChild(div2);


// ===============================
// Task 4: Generate a Table Row and Append to the Body
// ===============================

const table = document.createElement("table");
table.border = "1";

const row = document.createElement("tr");

const cell1 = document.createElement("td");
cell1.textContent = "John";

const cell2 = document.createElement("td");
cell2.textContent = "25";

const cell3 = document.createElement("td");
cell3.textContent = "Hyderabad";

row.appendChild(cell1);
row.appendChild(cell2);
row.appendChild(cell3);

table.appendChild(row);

document.body.appendChild(table);


// ===============================
// Task 5: Add Multiple Buttons and Append to the Body
// ===============================

const div3 = document.createElement("div");

const buttonNames = [
    "Save",
    "Edit",
    "Delete",
    "Submit",
    "Reset"
];

buttonNames.forEach(name => {
    const button = document.createElement("button");
    button.textContent = name;
    div3.appendChild(button);
});

document.body.appendChild(div3);