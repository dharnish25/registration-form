




function validateName(name){
    const regex=/^[A-Za-z\s]+$/;
    if(!regex.test(name)){
        return"Name must contains space and alphabets"
    }
    return"valid"
}
function validateMailid(mailid){
    const regex=/^[a-zA-Z0-9.-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;    
    if(!regex.test(mailid)){
        return"Mail not found"
    }
    return"valid"
}
function validatePassword(password){
    const regex=/^(?=.*[A-Z])(?=.*\d).{8,}$/;
    if(!regex.test(password)){
        return"password must be strong"
    }
    return"valid"
}
function validatePhone(Phone){
    constregex=/^[9876][0-9]{10}$/;
    if(!regex.test(Phone)){
        return"phone number should be start with 9876"
    }
    return"valid"
}





function handleform(){
   let name= document.getElementById("name").value;
   let mailid=document.getElementById("mail id").value;
   let password= document.getElementById("password").value;
   let Phone= document.getElementById("Phone").value;
   
   let validateName=validateName(name)
   let validateMailid=validateMailid(mailid)
   let validatePassword=validatePassword(password)
   let validatePhone=validatePhone(Phone)

}
