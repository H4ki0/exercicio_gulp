const paisCorreto = "Brasil";
let paisCliente = prompt("Em que país você nasceu ? ");
const messageSuccess = ('Você pode continuar a pesquisa');
const messageError = ("Você não pode continuar essa pesquisa");

paisCorreto == paisCliente? alert(messageSuccess): alert(messageError);