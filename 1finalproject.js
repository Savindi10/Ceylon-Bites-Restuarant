// select the button by its ID
const LoginButton = document.getElementById("LoginButton");
const WelcomeMessage =document.getElementById("WelcomeMessage");

// Add an event 
LoginButton.addEventListener ("click" , function() {

    const username = prompt("Please Enter Your Name :");
if (username){
    alert("Welcome to Ceylon Bites Restaurant" + " " +username);
} else{ 
    alert("Welcome to Ceylon Bites Restaurant !")

}

});
