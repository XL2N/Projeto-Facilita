// Navbar
const elemsDropdown = document.querySelectorAll(".dropdown-trigger");
const instancesDropdown = M.Dropdown.init(elemsDropdown, {
    coverTrigger: false
});
const elemsSidenav = document.querySelectorAll(".sidenav");
const instancesSidenav = M.Sidenav.init(elemsSidenav,{
    edge: "left"
});
// formulario
const button = document.getElementById("button")

button.addEventListener('click',(event) =>{
   event.preventDefault()
   const nome = document.getElementById("nome");
   const senha = document.getElementById("senha");
   const email = document.getElementById("email");
   const Csenha = document.getElementById("Csenha")
 

  if(nome.value == ""){
    
    nome.classList.add("erroInput");  
    document.getElementById("nome-erro").style.display = "block";
    
  }else{
    nome.classList.remove("erroInput");
    document.getElementById("nome-erro").style.display = "none"
     nome.classList.add("correctInput"); 
    
  }
  
  if(email.value == ""){
    email.classList.add("erroInput");
    document.getElementById("email-erro").style.display = "block";
    
  }else{
    email.classList.remove("erroInput") 
    document.getElementById("email-erro").style.display = "none"
    email.classList.add("correctInput"); 
  }
  
  if(senha.value == ""){
    senha.classList.add("erroInput");
    document.getElementById("senha-erro").style.display = "block";
    
   }else{
    senha.classList.remove("erroInput")
    document.getElementById("senha-erro").style.display = "none"
    senha.classList.add("correctInput"); 
  }
  
  if(Csenha.value == ""){
    Csenha.classList.add("erroInput");
    document.getElementById("Csenha-erro").style.display = "block";
    
    
  }else{
    Csenha.classList.remove("erroInput") 
    document.getElementById("Csenha-erro").style.display = "none"
    Csenha.classList.add("correctInput"); 
  }
  if(email.value != ""){
    document.getElementById("email-erroI").style.display = "block"
  
 
  if(email.value.indexOf("@") == -1 || email.value.indexOf(".") == -1 || 
   email.value.indexOf(".") - email.value.indexOf("@") == 1 ||email.value.indexOf("@") -       
   email.value.indexOf(".") == 1){
    email.classList.add("erroInput");
    document.getElementById("email-erroI").style.display = "block"
    

  }else{
    email.classList.remove("erroInput") 
    document.getElementById("email-erroI").style.display = "none"
  }
}else{ 
    document.getElementById("email-erroI").style.display = "none"
  }
  if(senha.value != ""){
    document.getElementById("senha-erroI").style.display = "block"
    
    
  if(senha.value.length <= 7){
     senha.classList.add("erroInput"); 
     document.getElementById("senha-erroI").style.display = "block"
     
    
  }else{
    senha.classList.remove("erroInput") 
    document.getElementById("senha-erroI").style.display = "none"
  }
  }else{
     document.getElementById("senha-erroI").style.display = "none"
  }
  if(Csenha.value !=""){
    document.getElementById("Csenha-erroI").style.display = "block"
    
  
  if(Csenha.value != senha.value){
     Csenha.classList.add("erroInput");  
     document.getElementById("Csenha-erroI").style.display = "block"
     
  }else{
    Csenha.classList.remove("erroInput") 
    document.getElementById("Csenha-erroI").style.display = "none"
  }
  }else{
    document.getElementById("Csenha-erroI").style.display = "none"
  }


})


function validar(){
  const nome = document.getElementById("nome");
   const senha = document.getElementById("senha");
   const email = document.getElementById("email");
   const Csenha = document.getElementById("Csenha")
 

  if(nome.value == ""){
    nome.classList.add("erroInput");  
    document.getElementById("nome-erro").style.display = "block";
    nome.classList.remove("correctInput");
    
  }else{
    nome.classList.remove("erroInput");
    document.getElementById("nome-erro").style.display = "none"
    nome.classList.add("correctInput");
    
  }
  
  if(email.value == ""){
    email.classList.add("erroInput");
    document.getElementById("email-erro").style.display = "block";
    email.classList.remove("correctInput");
    
  }else{
    email.classList.remove("erroInput") 
    document.getElementById("email-erro").style.display = "none"
    email.classList.add("correctInput");
  }
  
  if(senha.value == ""){
    senha.classList.add("erroInput");
    document.getElementById("senha-erro").style.display = "block";
    senha.classList.remove("correctInput");
    
   }else{
    senha.classList.remove("erroInput")
    document.getElementById("senha-erro").style.display = "none"
    senha.classList.add("correctInput");
  }
  
  if(Csenha.value == ""){
    Csenha.classList.add("erroInput");
    document.getElementById("Csenha-erro").style.display = "block";
    Csenha.classList.remove("correctInput");
    
    
  }else{
    Csenha.classList.remove("erroInput") 
    document.getElementById("Csenha-erro").style.display = "none"
    Csenha.classList.add("correctInput");
  }
  if(email.value != ""){
    document.getElementById("email-erroI").style.display = "block"
  
 
  if(email.value.indexOf("@") == -1 || email.value.indexOf(".") == -1 || 
   email.value.indexOf(".") - email.value.indexOf("@") == 1 ||email.value.indexOf("@") -       
   email.value.indexOf(".") == 1){
    email.classList.add("erroInput");
    email.classList.remove("correctInput");
    document.getElementById("email-erroI").style.display = "block"
    

  }else{
    email.classList.remove("erroInput") 
    document.getElementById("email-erroI").style.display = "none"
    email.classList.add("correctInput");
  }
}else{ 
    document.getElementById("email-erroI").style.display = "none"
  }
  if(senha.value != ""){
    document.getElementById("senha-erroI").style.display = "block"
    
    
  if(senha.value.length <= 7){
     senha.classList.add("erroInput"); 
     senha.classList.remove("correctInput");
     document.getElementById("senha-erroI").style.display = "block"
     
    
  }else{
    senha.classList.remove("erroInput") 
    senha.classList.add("correctInput");
    document.getElementById("senha-erroI").style.display = "none"
  }
  }else{
     document.getElementById("senha-erroI").style.display = "none"
  }
  if(Csenha.value !=""){
    document.getElementById("Csenha-erroI").style.display = "block"
    
  
  if(Csenha.value != senha.value){
     Csenha.classList.add("erroInput");  
     Csenha.classList.remove("correctInput");
     document.getElementById("Csenha-erroI").style.display = "block"
     
  }else{
    Csenha.classList.remove("erroInput") 
    Csenha.classList.add("correctInput");
    document.getElementById("Csenha-erroI").style.display = "none"
  }
  }else{
    document.getElementById("Csenha-erroI").style.display = "none"
  }

}


