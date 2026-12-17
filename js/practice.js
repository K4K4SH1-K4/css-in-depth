
function increase_font_size(){
     document.getElementById("demo").style.fontSize = '30px';
}
function reset_font_size(){
    document.getElementById("demo").style.fontSize ="16px";
}
function resize_small(){
    document.getElementById("anime").src = '../assets/log-header-css-depth.png';
}
function resize_large(){
    document.getElementById('anime').src = '../assets/log.png'
}

function hide_text(){
    document.getElementById('hidden').style.display='none';
}
function show_text(){
    document.getElementById('hidden').style.display='block';
}


const $companyName = "Swoosh-Pay";
function pop_alert(){
    alert($companyName);
}

let a,b,carName;
a = 5;
b= 6;
carName="BMW";
document.getElementById("math").innerHTML = a;
document.getElementById("whip").innerHTML = carName

// Continuing where I left off!
// --Redeclaring
var $firstName = "Ndagha";
// $firstName = Ndagha for now!
var $firstName = "Andy";
// $firstName = Andy now! 

var x = 2; // Allowed
//let x = 3; // Not allowed
{
    let x = 4; // Allowed
   // let x = 4; // Not allowed
}
{
    let x = 4; // Allowed
   // var x = 5; // Not allowed
}
// Constant ("const") variables features!
// 1. -- It can not be reassigned


//$companyName = "Other-companies"; // Can't be overriden sorry: error!

// 2. -- Must have a value when they are being declared
//const $fakeCompanys; // This gives an error

const $fakeCompanys = "Scammers";
function change_text(){
    document.getElementById("demo").innerHTML = $companyName;
}

//  constant array
// -- Declaring an array
const users = ["Agents","Receiver"]

//Changing an element of a constant array
users[1] ="Sender";

// Adding an element to a constan array
users.push("Admin");

// Console check
//-- console.log(users);

// Constant Objects

// Creating a constant object
const car = {type: "Dodge", model:"Hellcat", color:"animated"};

// Changing a property
car.color ="black";
//Adding a property
car.owner = "k4k4sh1";
// Console check
//-- console.log(car);

const discount = 0.4; //The discount here is a standalone reference
{
    const discount = 0.8; // The discount here is also a stand alone varible and it is treated as scoped "let"
}
//console.log(discount); // The output will be 0.4

// Increment
//--  let sampleNum = 5;
//-- sampleNum++;
//-- console.log(sampleNum);


// Assignment "+=","-=","*=", "/=" and "%=" 
//-- let sampleNum = 10;
//-- sampleNum += 5;
//-- console.log(sampleNum);

// Functions

let sampleNum = myFunction(2,4); // The return value will be returned and stored in "sampleNum"

function myFunction(a,b){
  
    return a + b; // Functions returns the sum of a and b and stops executing.
}

let sum = document.getElementById("sum").innerHTML = myFunction(3,4);

// Celsius converting program

// Enter fahreinheit value to be converted
var fahreinheit = 1; // Fahreinheit value goes here

function toCelcius(fahreinheit){
    return (5/9)*(fahreinheit-32);
}
let answer = toCelcius(1)
let celsius = document.getElementById("celsius").innerHTML=answer;
let fahreinheitValue = document.getElementById("farhrenheit").innerHTML = fahreinheit;

// LOCAL VARIABLES
// -- variables that can not be accessed outside of the declared block
function aboutCars (){
    let carBrand = "Toyota";
}
// carBrand cannot be accessed here

// JavaScript Objects
// -- Declaring objects
const person = {
    firsName: "Ndagha", 
    lastName:"Smoke",
    age:5
};
// Accessing object properties
// 1-- objectName.propertyName
let sampleName = person.firsName;

// 2-- objectName["propertyName"]
let sampleLast = person.lastName;
console.log(sampleName + " " + sampleLast);

// Methods
// -- Perform actions on properties
const team = {
    teamName: "Arsenal",
    players: 11,
    goal: 120,
    wins: 12,
    losses: 4,
    winRate: function(){
        let totalGames = this.wins + this.losses;
        return (this.wins/totalGames)*100;
    }
};

// Accessing object methods
console.log(team.winRate());