
// document.getElementById("btn").onclick( function add(){

//      let n1 = document.getElementById("num1").value;
//  let n2 = document.getElementById("num2").value;

//  const res = n1+n2;

//  document.getElementById("res").textContent = res;

// });

// function add(){

// }

let n1 = document.getElementById('num1').value;
let n2 = document.getElementById('num2').value;

const btn = document.getElementById("btn");
btn.onclick = function(){
    
let n1 = document.getElementById('num1').value;
let n2 = document.getElementById('num2').value;

    const add = n1 + n2;
    console.log(typeof(n1));

    document.getElementById("res").textContent = add;
}

const btnmul = document.getElementById("btnmul");
btnmul.onclick = function(){
    let n1 = document.getElementById('num1').value;
let n2 = document.getElementById('num2').value;

    const multi = n1 * n2;

    document.getElementById("res").textContent = multi;
}

const btnsub = document.getElementById("btnsub");
btnsub.onclick = function(){
    let n1 = document.getElementById("num1").value;
    let n2 = document.getElementById("num2").value;
    console.log(n1);

    let sub = 0;
    if(n1>n2){
        sub = n1 - n2;
    }else if(n1<n2){
        sub = n2 - n1;
    }else {
        return "Not valid";
    }
    console.log("hello");

    document.getElementById("res").textContent = sub;

}