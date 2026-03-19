/*************************************************
 Step 1: Constructor function
*************************************************/
function Dog(name, breed, show, description, mySound, canTalk) {
    this.name = name;
    this.breed = breed;
    this.show = show;
    this.description = description;
    this.mySound = mySound;
    this.canTalk = canTalk;

    /*************************************************
     Step 2: Method with conditional
    *************************************************/
    this.myGreeting = function() {
        let talkMessage = "";

        if (this.canTalk) {
            talkMessage = "I can talk!";
        } else {
            talkMessage = "I cannot talk.";
        }

        return "Hello, my name is " + this.name +
        ". " + this.mySound +
        " I starred in the TV show " + this.show +
        ". My character is a " + this.breed +
        ". " + this.description +
        " " + talkMessage;
    };
}

/*************************************************
 Step 3: Create dog objects
*************************************************/

// Original dog
let dog1 = new Dog(
    "Puff",
    "Poodle",
    "The Proud Family",
    "I was the family dog in a cartoon about a 14-year-old girl and her wacky family and friends",
    "I bark proudly to protect my family",
    false
);

// New dog 1
let dog2 = new Dog(
    "Brian",
    "Labrador Retriever",
    "Family Guy",
    "I am the Griffin family's talking dog",
    "I speak fluent English",
    true
);

// New dog 2
let dog3 = new Dog(
    "Scooby-Doo",
    "Great Dane",
    "Scooby-Doo",
    "I solve mysteries with my friends",
    "Ruh-roh!",
    true
);

/*************************************************
 Step 4: Store dogs in an object
*************************************************/
let dogs = {
    Puff: dog1,
    Brian: dog2,
    ScoobyDoo: dog3
};

/*************************************************
 Step 5: Display all dogs using for...in loop
*************************************************/
let output = "<h3>Available Dogs:</h3>";

for (let key in dogs) {
    output += "<b>" + key + "</b><br>";

    for (let prop in dogs[key]) {
        if (typeof dogs[key][prop] !== "function") {
            output += prop + ": " + dogs[key][prop] + "<br>";
        }
    }
    output += "<br>";
}

document.getElementById("dogMessage").innerHTML = output;

/*************************************************
 Step 6: Prompt user
*************************************************/
let userChoice = prompt("Enter a dog name (Puff, Brian, ScoobyDoo):");

/*************************************************
 Step 7: Display selected dog or error
*************************************************/
if (dogs[userChoice]) {
    document.getElementById("dogMessage").innerHTML += 
        "<h3>Selected Dog:</h3>" + dogs[userChoice].myGreeting();
} else {
    document.getElementById("dogMessage").innerHTML += 
        "<h3>Error: Dog not found.</h3>";
}