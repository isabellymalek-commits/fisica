let fonte = 24;

function aumentarFonte(){

fonte +=2;

document.body.style.fontSize = fonte+"px";

}

//======================
// LEITURA POR VOZ
//======================

function lerPagina(){

let texto=document.body.innerText;

let fala=new SpeechSynthesisUtterance(texto);

fala.lang="pt-BR";

fala.rate=0.9;

speechSynthesis.speak(fala);

}

//======================
// ALTO CONTRASTE
//======================

function altoContraste(){

document.body.classList.toggle("alto");

}

//======================
// COMANDOS DE VOZ
//======================

function iniciarComando(){

const reconhecimento=
new(window.SpeechRecognition||
window.webkitSpeechRecognition)();

reconhecimento.lang="pt-BR";

reconhecimento.start();

reconhecimento.onresult=function(event){

let comando=
event.results[0][0].transcript.toLowerCase();

if(comando.includes("ler página")){

lerPagina();

}

if(comando.includes("consulta")){

alert("Abrindo consultas");

}

if(comando.includes("medicamento")){

alert("Abrindo medicamentos");

}

if(comando.includes("contraste")){

altoContraste();

}

}

}