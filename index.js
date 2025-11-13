function login(username, password){
    let users=["Sonali","Nitin","Vinay"];
    if(!users.includes(username)){
        return "User not found, Plase signup";
    } else{
        if(password==="Emp@123"){
            return "Login successful!";
        } else{
            return "Wrong password";
        }
    }
}
console.log(login("Sonali","Emp@123"));
console.log(login("Nitin","test123"));
console.log(login("Rahul","Emp@123"));