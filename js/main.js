
function validationData() {
    var user = document.getElementById("user").value;
    var email = document.getElementById("email").value;
    var pass = document.getElementById("pass").value;
    var confirmpass = document.getElementById("confirmpass").value;
    var result = document.getElementById("result");

    result.setAttribute("class", "alert theme-danger d-block text-center")

    if (user == "" && email == "" && pass == "" && confirmpass == "") {
        result.innerHTML = "Enter Data";
        return false;
    } 
    
    else if (user.length < 5 || user.length > 15) {
        result.innerHTML="Enter 5-15 charachter in name"
        return false;
    } 
    
    else if (email.indexOf("@",1) == -1 || !email.includes(".com",5) == -1){
        result.innerHTML="Enter a valid email"
        return false;
    }
    
    else if (pass.length <8){
        result.innerHTML="Weak password"
        return false;
    } 
    
    else if(pass !=confirmpass){
        result.innerHTML="Password doesnt match"
        return false
    } 
    
    else{
        return true;
    }

}
