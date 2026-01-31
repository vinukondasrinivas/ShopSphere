document.getElementById("details").addEventListener("submit",function data(e){
    e.preventDefault();
    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value;
    let password=document.getElementById("password").value;
    let mobile=document.getElementById("mobile").value;

    let userData={
        name:name,
        email:email,
        mobile:mobile,
        password:password,
    };
    console.log(userData);
    localStorage.setItem("userData",JSON.stringify(userData));
    alert('Registartion Successful!!!');
    window.location.href="./login.html";
    
})