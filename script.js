// 7. Ask user’s age and check if eligible to vote
// If age >= 18 → “Eligible”, else → “Not eligible”

function vote() {
    let age = prompt("Enter your Age: ");

    if (age === null) {
        console.error("You Cancelled it!");
    } else if (age.trim() === "") {
        console.error("Please write something in the prompt box.")
    } else {
        age = Number(age);
        if (isNaN(age)) {
            console.error("Please enter numbers.")
        } else {
            if (age >= 18) {
                console.log("Eligible")
            } else if (age < 0) {
                console.log("Enter Positive Number!!!");
            } else {
                console.log("Not Eligible")
            }
        }
    }
}
// vote();

// 8.  Print multiplication table of 5
// Use loop to print 5 × 1 to 5 × 10.

function table() {
    for (let i = 1; i <= 10; i++) {
        console.log(`5 x ${i} = ${i * 5}`)
    };
}
// table()

// 9. Count how many numbers between 1 and 15 are greater than 8
// Loop and count conditionally.

function gt8() {
    let count = 0;
    for (let i = 1; i <= 15; i++) {
        if (i > 8) count++
    }
    console.log(count)
}
// gt8()

// 10. Ask user for password and print access status
// Hardcoded correct password. Compare with user input.

function auth() {
    let pswd = prompt("Enter your Password: ").trim();

    if (pswd === null) {
        console.log("Cancelled!!!")
    } else if (pswd === "") {
        console.log("Enter your password and then click OK.")
    } else if (pswd === "Z@hir,786") {
        console.log("Correct Password, Access granted!")
    } else {
        console.log("Wrong Password")
    }
}
// auth()


// Level 2 – Slightly Tougher but Logical


// 11. Allow only 3 attempts to enter correct password
// If user gets it right early, stop. If not → “Account locked”

function limited() {

    let attempts = 0;
    let opened = false;
    let password = "zahirbhai";

    let pass = prompt("Enter your password: ").trim();
    if (pass === password) opened = true;
    attempts++;


    while (pass !== password) {
        if (attempts === 3) {
            console.error("Account Locked")
            break;
        }
        pass = prompt("Enter your password: ").trim();
        if (pass === password) opened = true;
        attempts++;
    }

    if (opened) console.log("Account Opened");

}
// limited()

// 12. Ask user for words until they type “stop”. Count how many times they typed “yes”
// Loop until "stop" is typed. Count "yes".

function yes() {
    let count = 0;
    let word = prompt("Enter any word, if you want to stop then enter stop.")

    while (word !== null) {
        word = word.trim();
        if (word === "stop") {
            console.log(`yes is typed ${count} ${count === 1 ? "time" : "times"}.`)
            return;
        } else if (word === "yes") {
            count++;
        }
        word = prompt("Enter any word, if you want to stop then enter stop.");
    }

}
// yes()

// 13. Print numbers divisible by 7 from 1 to 50
// Use modulo % and loop.

function divBySeven() {
    for (let i = 1; i < 50; i++) {
        if (i % 7 === 0) {
            console.log(i);
        }
    }
}
// divBySeven()

// 14. Sum of all odd numbers from 1 to 30
// Add only odd numbers. Print final sum.

function sumOfOdd() {
    let sum = 0;
    for (let i = 1; i <= 30; i += 2) {
        sum += i;
    }
    console.log(sum)
}
// sumOfOdd()

// 15. Keep asking number until user enters an even number
// Use while loop. Stop only if input is even.

function stopEven() {
    let num = +prompt("Enter Number, to stop enter even number: ");

    while (num % 2 !== 0) {
        console.log(num);
        num = +prompt("Enter Number, to stop enter even number: ");
    }
    console.log(num);
    console.log("You have entered the even number so the program is stopped.");
}
// stopEven()

// 16. Print numbers between two user inputs
// Input start and end using prompt() → print all between.

function btn() {
    let start = +prompt("Start: ");
    let end = +prompt("End: ");

    if (start > end) console.error("End must be bigger!")

    for (let i = start; i <= end; i++) {
        console.log(i);
    }
}
// btn()

// 17. Print only first 3 odd numbers from 1 to 20
// Use loop. Stop with break after 3 odd prints.

function print3Odd() {
    let count = 0;
    for (let i = 1; i <= 20; i += 2) {
        console.log(i);
        count++;
        if (count >= 3) break
    }
}
// print3Odd()

// 18. Ask user 5 numbers. Count how many are positive
// Use loop + condition + counter.

function pve() {
    let count = 0;
    for (let i = 1; i <= 5; i++) {
        let num = +prompt("Number: ");
        if (num >= 0) count++;
    }
    console.log(count);
}
// pve()

// 19. ATM Simulator – Allow 3 withdrawals
// Start with ₹1000 balance. Ask withdrawal amount 3 times.
// If enough balance → deduct
// Else → print “Insufficient balance”

function atm() {
    count = 0;
    let balance = 1000;

    while (count !== 3 && balance !== 0) {
        let withdrawal = +prompt("Withdrawal amount: ");
        if (withdrawal < 0) console.error("amount can't be in negative!");
        else {
            if (withdrawal > balance) console.error("Insufficient balance");
            else if (withdrawal <= balance) {
                balance -= withdrawal;
                console.log(`withdrawal: ${withdrawal}`);
            }
            console.log(`balance: ${balance}`);
        }
        count++;
    }
}
// atm()