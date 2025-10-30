 document.getElementById("changeP").innerHTML="1";
document.getElementById("addButton").innerHTML="add value";

//selecting the button and adding an event listener for a mouse click that wil run a function
document.getElementById("addButton").addEventListener("click", function(){
    let origin = document.getElementById("changeP").innerHTML;
  console.log(origin);
    //casting to convert to string to number 
    origin=pasrseInt(origin)+1;
    document.getElementById("changeP").innerHTML=origin;
});

/*
document.getElementById("multiplicationbutton").addEventListener("click", function(){ 
    let origin = document.getElementById("changeP").innerHTML; 
    let arr = [];
    for(let a = 0; a < 5; a++){ 
        arr.push(parseInt(origin)*(a+1));

    }
});
*/
//functional components - card itself is functional 
//click - mouse up, mouse down, keyboard up / down, 
//tag name - multiple elements at a time 
//getElementByTagName(//button)[//0]
//gets the add button 
//
//getelementbyclassname()[]
//same rules as tag 


document.getElementsByClassName("card"){ 
    let origin = document.getElementById(tableBody); 
    
    for (let i = 1; a < 10; i++){ 
       
    } 
    }
}

