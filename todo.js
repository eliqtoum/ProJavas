function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value;

    if (taskText === "") {
        alert("Bitte Aufgabe eingeben!");
        return;
    }

    const li = document.createElement("li");
    li.innerText = taskText;

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}