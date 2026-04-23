async function getRegistrations() {
  const response = await fetch(BASE_URL + "/registrations");
  const registrations = await response.json();
  const list = document.getElementById("registrationList");
  list.innerHTML = "";
  registrations.forEach(r => {
    const li = document.createElement("li");
    li.textContent = `ID: ${r.id}, Student: ${r.studentName}, Email: ${r.studentEmail}, Course ID: ${r.courseId}`;
    list.appendChild(li);
  });
}