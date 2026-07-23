// 1. Library Management System

let books = ["Math", "English", "Science", "Urdu", "Computer", "Physics", "Chemistry", "Biology"];

let choice = prompt("1. Issue Book\n2.Return Book\n3. Search Book\n4. Show All Books");

if (choice == 1) {

    let book = prompt("Enter Book Name");
    let found = false;

    for (let i = 0; i < books.length; i++) {
        if (books[i] == book) {
            found = true;
        }
    }

    if (found) {
        alert("Book Issued Successfully");
    } else {
        alert("Book Not Available");
    }

}

else if (choice == 2) {

    let book = prompt("Enter Book Name");
    let found = false;

    for (let i = 0; i < books.length; i++) {
        if (books[i] == book) {
            found = true;
        }
    }

    if (found) {
        alert("Book Found");
    } else {
        alert("Book Not Found");
    }

}

else if (choice == 3) {

    for (let i = 0; i < books.length; i++) {
        alert(books[i]);
    }

}


// 3. Lucky Draw System

let number = Math.floor(Math.random() * 20) + 1;

let win = false;

for (let i = 1; i <= 5; i++) {

    let guess = prompt("Guess Number (1-20)");

    if (guess == number) {
        alert("Congratulations! You Won.");
        alert("Attempts Used: " + i);
        win = true;
        break;
    }

}

if (win == false) {

    alert("Better Luck Next Time.");
    alert("Correct Number: " + number);
    alert("Attempts Used: 5");

}

// 3. School Bus Management System

let seats = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15];

let seat = Number(prompt("Enter Seat Number"));

let found = false;

for (let i = 0; i < seats.length; i++) {

    if (seats[i] == seat) {
        found = true;
    }

}

if (found) {
    alert("Seat Available");
} else {
    alert("Seat Not Available");
}

/////////////////////////////////////////////////////////////////////////