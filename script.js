function forLoop(){

let text="For Loop (Numbers 1 to 5)<br>";

for(let i=1;i<=5;i++){
text += "Number: " + i + "<br>";
}

document.getElementById("output").innerHTML=text;

}


function whileLoop(){

let text="While Loop (Counting)<br>";
let i=1;

while(i<=5){
text += "Count: " + i + "<br>";
i++;
}

document.getElementById("output").innerHTML=text;

}


function doWhileLoop(){

let text="Do While Loop Example<br>";
let i=1;

do{
text += "Value: " + i + "<br>";
i++;
}
while(i<=5);

document.getElementById("output").innerHTML=text;

}


function forInLoop(){

let student={
name:"Harshitha B N",
course:"Web Development",
city:"Bangalore"
};

let text="For In Loop (Student Object)<br>";

for(let key in student){
text += key + " : " + student[key] + "<br>";
}

document.getElementById("output").innerHTML=text;

}


function forOfLoop(){

let subjects=["HTML","CSS","JavaScript","React.js"];

let text="For Of Loop (Subjects)<br>";

for(let subject of subjects){
text += subject + "<br>";
}

document.getElementById("output").innerHTML=text;

}


function breakExample(){

let text="Break Example<br>";

for(let i=1;i<=5;i++){

if(i==4){
text += "Loop stopped at 4";
break;
}

text += i + "<br>";

}

document.getElementById("output").innerHTML=text;

}


function continueExample(){

let text="Continue Example<br>";

for(let i=1;i<=5;i++){

if(i==3){
text += "Skipped 3<br>";
continue;
}

text += i + "<br>";

}

document.getElementById("output").innerHTML=text;

}