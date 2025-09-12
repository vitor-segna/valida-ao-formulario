function validarFormulario(){
    const nomeRegex = /^[a-zA-Z\s]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const idadeRegex = /^\d+$/;
    const celularRegex = /^\d{10,}$/;

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value; 
    const idade = document.getElementById("idade").value;
    const celular = document.getElementById("celular").value;

    if(!nome.match(nomeRegex)){
    alert("Nome inválido, Use apenas letras e espaços.");
    return false;    
    }

    if(!email.match(emailRegex)){
    alert("E-mail inválido, Insira um e-mail válido.");
    return false;    
    }


  if(!idade.match(idadeRegex)){
    alert("Idade inválida, insira o tanto de números correto.");
    return false; 
  }
  
  if(!celular.match(celularRegex)){
    alert("Celular inválido, insira o correto.");
    return false;
  }
 
}
