let name = prompt("enter you name");

let userName = `@${"name=",name}${name.length}`;
let bio = prompt("your profession")
 
let bioOut= `| ${bio} |`
document.querySelector("#uid").append(userName);
document.querySelector("#bio").prepend(bioOut);
document.querySelector("#name").append(name);

