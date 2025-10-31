
document.getElementById("changeP").innerHTML="1";
document.getElementById("addButton").innerHTML="add value";

// I am selecting the button and adding an event listener for a mouse click that will
// run a function
document.getElementById("addButton").addEventListener("click",function(){
    let origin=document.getElementById("changeP").innerHTML;
    console.log(origin);
    //casting to convert string to number
    origin=parseInt(origin)+1;
    document.getElementById("changeP").innerHTML=origin;
});


document.getElementById("MultiplicationButton").addEventListener("click",function(){
    let origin=document.getElementById("changeP").innerHTML;
    let arr=[];
    for(let a=0;a<10;a++){
        arr.push(parseInt(origin)*(a+1));
    }

    document.getElementById("table").innerHTML=arr.join(", ");
});

document.getElementById("MultiplicationButton").addEventListener("click", function(){ 
  let origin = document.getElementById("changeP").innerHTML;
  let result; 
  for(let a =1; a<=10; a++){ 
  result = origin*a; 
  document.getElementById("td"+a).innerHTML=result;
}
}); 
  
  let array=[];
  let origin = document.getElementById("changeP").innerHTML;
  for(let x = 1; x <= 10; x++){ 
    let num = origin*x;
    array.push(num);
  }

  console.log(array);
  //if i want to retrieve the array i will start at index 0 and go up until index 9
  //challenge is how to put it in the tag name 
let numxber = array.map(ab);
console.log(numxber);
function ab(num){
  return num*5;
}

  //get elementsbytagname will return the array of the functions
  for(let index = 0; index <array.length; index++){
      document.getElementsByTagName("td")[index].innerHTML=array[index];
      
    }

//conclusion: i would need one for the array and one for the td tags, therefore this approach will not be the most suitable one 
//another thing we can do is, use array.map to figure out a way 