document.querySelector("#form-contacto").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("¡Gracias por contactarte con el Hotel Encanto de Tupiza! Te responderemos pronto.");
    this.reset();
});