// Question 1
function Question1(){
    const x = "123";
    console.log(x * 1 + 7);
     // OR
    console.log(Number(x) + 7);
}
 console.log("Q1----");
 
 Question1();

// Question 2-------------------------
 
function Question2(){

  let values = [ 0, 1 , false ,NaN,""," ",'']; // why is NaN not considered false?

for(let i =0;i< values.length;i++){
    const value = values[i];
    if (value == false ) {
        console.log("invalid");
    }
    else{
        console.log("valid");
    }
    
}  
}
 console.log("Q2----------");
Question2();

// Question 3-----------------------------

function Question3(){
    for(let i=1;i<11;i++){
        if(i%2==0){
            continue;
        }
        console.log(i);
    }
} 
console.log("Q3----------");
Question3();

// Question 4 -------------------------
function Question4(){
    let arr =[1, 2, 3, 4, 5];
    console.log(arr.filter(num => num%2==0))
    
}
console.log("Q4----------");
 Question4();

 // Q6 -------------

function Question6(){
     let day = 2; 
    switch(day){
        case 1: console.log("sunday"); break; 
        case 2: console.log("monday"); break;
        case 3: console.log("tuesday"); break;
        case 4: console.log("wednesday"); break;
        case 5: console.log("thrusday"); break;
        case 6: console.log("friday"); break;
        case 7: console.log("saturday"); break;
    }
}
console.log("Q6-----------");
Question6();

// Q8 ------------------------

function Question8(){
    let num = 15;
    if (num%3 == 0 && num%5 ==0) {
        console.log("divisable by both");
        
    }
     else if (num%3 == 0) {
        console.log("divisable by 3 only");
        
    }
    else if (num%5 ==0){
        console.log("divisable by 5 only");
        
    }
    else {
        console.log("not divisable by any");
        
    }
}
console.log("Q8--------------");
Question8();

//Q9--------------

let Question9 = num => num * num;
console.log("Q9-----------");
console.log(Question9(5));

//Q11 -----------------
function add(...numbers){
      let total = 0;
    for (let i = 0; i < numbers.length; i++) {
        total = numbers[i] + total;
       
    }
 console.log(total);
}
console.log("Q11-----------");

add(1,3,5,5,6,9);

//Q13 -----------------------------------
function findGreatest(arr){
    let num = arr[0]
    for(let i=0;i<arr.length;i++){
        if (num < arr[i]) {
            num = arr[i]; 
        } else {
            continue;
        }
    }
    console.log(num);
    
}
console.log('Q13-------------');

findGreatest([1,2,3,4,5,22,1]);

// Q15 ---------------------------------
function strSplitter(str){
    let arr = str.split(" ")
    console.log(arr);
    
}
console.log('Q15-----------------');
strSplitter("The quick brown fox");




