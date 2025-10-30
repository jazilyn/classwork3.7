 document.getElementById("changeP").innerHTML="1";
document.getElementById("addButton").innerHTML="add vale";

//selecting the button and adding an event listener for a mouse click that wil run a function
document.getElementById("addButton").addEventListener("click", function(){
    let origin = document.getElementById("changeP").innerHTML;
  console.log(origin);
    //casting to convert to string to number 
    origin=parseInt(origin)+1;
    document.getElementById("changeP").innerHTML=origin;
});

