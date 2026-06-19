let questions,  posicion = 0;
document.addEventListener("DOMContentLoaded", () => {
    // Creamos na lista de objetos
    questions = [
        {qleft: "1.", qright: "Some Books On The Shelf.", answer: "", correct: "THERE ARE"},
        {qleft: "2.", qright: "Very Little Money Left In The Box.", answer: "", corrrect: "THERE IS"},
        {qleft: "3.", qright: "Only One Student In The Lab Now.", answer: "", corrrect: "THERE IS"},
        {qleft: "4.", qright: "Very Few People At The Conference.", answer: "", corrrect: "THERE ARE"},
        {qleft: "5.", qright: "No More Milk In The Jug.", answer: "", corrrect: "THERE IS"},
        {qleft: "6.", qright: "No More Cassettes In The Box.", answer: "", corrrect: "THERE ARE"},
        {qleft: "7.", qright: "No Time Left.", answer: "", corrrect: "THERE IS"},
        {qleft: "8.", qright: "Several Helicopters In The Airfield.", answer: "", corrrect: "THERE ARE"},
        {qleft: "9.", qright: "Some Letters For You On The Desk.", answer: "", corrrect: "THERE ARE"},
        {qleft: "10.", qright: "A Lot Of Mistakes In Your Composition.", answer: "", corrrect: "THERE ARE"}

    ];

    mostrarPregunta(posicion);

    document.getElementById("btnprev").addEventListener("click", () => {
        if(posicion != 0) {
            posicion--;
            mostrarPregunta(posicion);
        }
    })
     document.getElementById("btnnext").addEventListener("click", () => {
        if(posicion != questions.length-1) {
            posicion++;
            mostrarPregunta(posicion);
        }
    })
})

function mostrarPregunta(posicion) {
    const question = document.getElementsByClassName("question")[0];
    question.innerHTML = `
    <p>${questions[posicion].qleft}</p>
    <input type="text" id="q1" name="q1" value="${questions[posicion].answer}" readonly ondrop="soltartexto(event)" ondragover="permitirsoltar(event)">
    <p>${questions[posicion].qright}</p>
    `;
}

function iniciararrastre (evento) {
    // datatransfer.setdata() se utiliza para almacenar informacion en la cache del navegador
    // trim() se utiliza para eliminar espacios al inicio y al final de un string
    evento.dataTransfer.setData("text/plain", evento.target.textContent.trim());
}

function permitirsoltar(evento) {
    evento.preventDefault();
}

function soltartexto(evento) {
    evento.preventDefault();
    // datatransfer.getdata () se utiliza para recuperar la informacion de la cache
    const datos = evento.dataTransfer.getData("text/plain");
    questions[posicion].answer = datos;
    evento.target.value = datos;
}

function guardarResultados() {
    localStorage.setItem("questions", JSON.stringify(questions));
}