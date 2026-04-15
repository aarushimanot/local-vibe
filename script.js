function showTimetable() {
    document.getElementById("timetable").style.display = "block";
    document.getElementById("form").style.display = "none":
}

function showForm() {
    document.getElementById("form").style.display = "block";
    document.getElementById("timetable").style.display = "none";
}

function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirm = document.getElementById("confirm").value;;

let nameRegex =/^[A-Z][a-zA-z]{5,}$/
let emailRegex=/^[^\s@]+@[^\s@]+\.[^\s@]$/

if(!nameRegex.test(name))
{
    alert("Name must start with capital and min 6 letters");
    return false;
}
if(!emailRegex.test(email))
{
    alert("Invalid email");
    return false;
}
if(password.length<6)
{
    alert("Password must be 6 characters");
return false;
}
if(password!==confirm){
    alert("Passwords do not match");
    return false;
}

alert("Registratkion successsful");
return true;
}