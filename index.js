function signup(user){
    let users=["Shiri","Vicky","Rahul"];
    if(users.includes(user)){
        return "User Already Registered, Please login";
    } else{
        users.push(user);
        return "Signup Successful, Please Login";
    }
}
console.log(signup("Shiri"));
console.log(signup("Vinay"));