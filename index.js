const btn = document.getElementById("btn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");


tasks = [
    {name: "lau nhà"},
    {name: "Giặt quần áo"},
    {name: "Nấu cơm"},
];


const renderList = (tasks) => {
    let html = "";
    if(Array.isArray(tasks)){
        tasks.forEach((task) => {
            html += `<li>${task.name}</li>`
        });
        taskList.innerHTML = html;
    }
}
renderList(tasks);


btn.addEventListener("click", () =>  {
    const input = taskInput.value.trim();
    if(input === ""){
        alert("Vui lòng nhập tên công việc!");
        return;
    }else{
        let li = document.createElement("li");
        li.innerText = input;

        taskList.appendChild(li);

        taskInput.value = "";
    }

})