document.getElementById("taskForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const title = document.getElementById("taskTitle").value;
  const li = document.createElement("li");
  li.textContent = title;
  document.getElementById("taskList").appendChild(li);
  document.getElementById("taskTitle").value = "";
  console.log("Feature branch: add-task");

});
