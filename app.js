let a = 10;
document.write(`${a} <br>`)
document.write(`${++a} <br>`);
document.write(`${a++} <br>`);
document.write(`${--a} <br>`);
document.write(`${a--} <br>`);

var c = 2, b = 1;
//( var result = --c - --b + ++b + b--;
// document.write(`${result} <br>`);
document.write(`${--c} <br>`);
document.write(`${--c - --b} <br>`);
document.write(`${--c - --b + ++b} <br>`);


let user = prompt("whats your name");
document.write(`<h1> welcome ${user} </h1>`);

let table = Number(prompt("which number of table do you want like 2,3 ,4 ,5,6 share any number and get table of this number"));
document.write(`${table} * 1 = ${table * 1} <br>`);
document.write(`${table} * 2 = ${table * 2} <br>`);
document.write(`${table} * 3 = ${table * 3} <br>`);
document.write(`${table} * 4 = ${table * 4} <br>`);
document.write(`${table} * 5 = ${table * 5} <br>`);
document.write(`${table} * 6 = ${table * 6} <br>`);
document.write(`${table} * 7 = ${table * 7} <br>`);
document.write(`${table} * 8 = ${table * 8} <br>`);
document.write(`${table} * 9 = ${table * 9} <br>`);
document.write(`${table} * 10 = ${table * 10} <br> <br>`);


let sub1 = Number(prompt("obtained marks for first subject out of 100"));
let sub2 = Number(prompt("obtained marks for second subject out of 100"));
let sub3 = Number(prompt("obtained marks for third subject out of 100"));
let obtainedMark = sub1 + sub2 + sub3;
let totalMark = 300;
let per = obtainedMark/totalMark * 100 ;
if(per >= 80){
    document.write("A + 1");
}
else if( per >= 70 ){
    document.write("A Grade");
}

else if( per >= 60 ){
    document.write("B Grade");
}

else{
    document.write("Fail");
}