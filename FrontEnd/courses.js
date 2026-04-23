
async function getCourses() {
  const response = await fetch(BASE_URL);
  const courses = await response.json();
  const list = document.getElementById("courseList");
  list.innerHTML = "";
  courses.forEach(c => {
    const li = document.createElement("li");
    li.textContent = `ID: ${c.id}, Name: ${c.course_name}, Description: ${c.description}, Credits: ${c.credits}`;
    list.appendChild(li);
  });
}
