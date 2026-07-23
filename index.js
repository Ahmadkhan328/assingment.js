// 1. Football Team Selection System
let players = ["Ali", "Ahmed", "Hamza", "Usman", "Bilal", "Ayan"];
let fitness = [75, 48, 90, 66, 40, 81];

let selected = 0;
let rejected = 0;
let total = 0;

let highest = fitness[0];
let lowest = fitness[0];

let highestPlayer = players[0];
let lowestPlayer = players[0];

for (let i = 0; i < players.length; i++) {

    console.log(players[i] + " = " + fitness[i]);

    total = total + fitness[i];

    if (fitness[i] >= 60) {
        selected++;
        console.log(players[i] + " Selected");
    } else {
        rejected++;
        console.log(players[i] + " Rejected");
    }

    if (fitness[i] > highest) {
        highest = fitness[i];
        highestPlayer = players[i];
    }

    if (fitness[i] < lowest) {
        lowest = fitness[i];
        lowestPlayer = players[i];
    }
}

let average = total / fitness.length;

console.log("Selected Players = " + selected);
console.log("Rejected Players = " + rejected);
console.log("Highest Score = " + highest);
console.log("Highest Player = " + highestPlayer);
console.log("Lowest Score = " + lowest);
console.log("Lowest Player = " + lowestPlayer);
console.log("Total Score = " + total);
console.log("Average Score = " + average);

if (average >= 70) {
    console.log("Excellent Team Fitness");
} else {
    console.log("Team Needs More Training");
}