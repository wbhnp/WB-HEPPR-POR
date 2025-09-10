window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  const button = object('5w1VxWN30bu');
var player = GetPlayer();
var name = player.GetVar("UserName");

fetch("https://script.google.com/macros/s/AKfycbykQPngZ00LgXqNCQ4f0XHjsUELhOYXFBZ65PP3weVANrgi3W4Rzblba4UxpV3p4ug5/exec", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: name })
});
}

window.Script2 = function()
{
  const restart1 = object('6cMC1vufi8x');
var player = GetPlayer();
var userName = player.GetVar("UserName");

var answers = [
  { name: userName, slide: "DE_QUAIS_INFORMAÇÕES_ADICIONAIS_VOCÊ_PRECISA_PARA_AGIR", fieldNumber: "de_quais_informações_adicionais_você_precisa_para_agir", answer: player.GetVar("DE_QUAIS_INFORMAÇÕES_ADICIONAIS_VOCÊ_PRECISA_PARA_AGIR_de_quais_informações_adicionais_você_precisa_para_agir") }
];

fetch("https://script.google.com/macros/s/AKfycbykQPngZ00LgXqNCQ4f0XHjsUELhOYXFBZ65PP3weVANrgi3W4Rzblba4UxpV3p4ug5/exec", {
  method: "POST",
  mode: "no-cors",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ answers: answers })
});

}

window.Script3 = function()
{
  const restart1 = object('5g9gLz1SFyV');
var player = GetPlayer();
var userName = player.GetVar("UserName");

var answers = [
  { name: userName, slide: "QUAIS_SÃO_OS_SEUS_PRÓXIMOS_PASSOS", fieldNumber: "O_que_você_precisa_fazer", answer: player.GetVar("QUAIS_SÃO_OS_SEUS_PRÓXIMOS_PASSOS_O_que_você_precisa_fazer") },
  { name: userName, slide: "QUAIS_SÃO_OS_SEUS_PRÓXIMOS_PASSOS", fieldNumber: "Quem_fará_isso", answer: player.GetVar("QUAIS_SÃO_OS_SEUS_PRÓXIMOS_PASSOS_Quem_fará_isso") },
  { name: userName, slide: "QUAIS_SÃO_OS_SEUS_PRÓXIMOS_PASSOS", fieldNumber: "Quais_recursos_são_necessários", answer: player.GetVar("QUAIS_SÃO_OS_SEUS_PRÓXIMOS_PASSOS_Quem_fará_isso") }
];

fetch("https://script.google.com/macros/s/AKfycbykQPngZ00LgXqNCQ4f0XHjsUELhOYXFBZ65PP3weVANrgi3W4Rzblba4UxpV3p4ug5/exec", {
  method: "POST",
  mode: "no-cors",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ answers: answers })
});

}

window.Script4 = function()
{
  const restart1 = object('5zARIXDha6l');
var player = GetPlayer();
var userName = player.GetVar("UserName");

var answers = [
  { name: userName, slide: "QUAIS_SÃO_OS_SEUS_PRÓXIMOS", fieldNumber: "O_que_você_precisa_fazer_", answer: player.GetVar("QUAIS_SÃO_OS_SEUS_PRÓXIMOS_PASSOS_O_que_você_precisa_fazer_") },
  { name: userName, slide: "QUAIS_SÃO_OS_SEUS_PRÓXIMOS", fieldNumber: "Quem_fará_isso_", answer: player.GetVar("QUAIS_SÃO_OS_SEUS_PRÓXIMOS_PASSOS_Quem_fará_isso_") },
  { name: userName, slide: "QUAIS_SÃO_OS_SEUS_PRÓXIMOS", fieldNumber: "Quais_recursos_são_necessários_", answer: player.GetVar("QUAIS_SÃO_OS_SEUS_PRÓXIMOS_PASSOS_Quais_recursos_são_necessários_") }
];

fetch("https://script.google.com/macros/s/AKfycbykQPngZ00LgXqNCQ4f0XHjsUELhOYXFBZ65PP3weVANrgi3W4Rzblba4UxpV3p4ug5/exec", {
  method: "POST",
  mode: "no-cors",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ answers: answers })
});

}

window.Script5 = function()
{
  const restart1 = object('5nXg8JDi0bs');
var player = GetPlayer();
var userName = player.GetVar("UserName");

var answers = [
  { name: userName, slide: "O_QUE_SE_DESTACA_NA_SITUAÇÃO_ATUAL", fieldNumber: "Detalhe_1", answer: player.GetVar("O_QUE_SE_DESTACA_NA_SITUAÇÃO_ATUAL_Detalhe_1") },
  { name: userName, slide: "O_QUE_SE_DESTACA_NA_SITUAÇÃO_ATUAL", fieldNumber: "Detalhe_2", answer: player.GetVar("O_QUE_SE_DESTACA_NA_SITUAÇÃO_ATUAL_Detalhe_2") }
];

fetch("https://script.google.com/macros/s/AKfycbykQPngZ00LgXqNCQ4f0XHjsUELhOYXFBZ65PP3weVANrgi3W4Rzblba4UxpV3p4ug5/exec", {
  method: "POST",
  mode: "no-cors",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ answers: answers })
});

}

};
