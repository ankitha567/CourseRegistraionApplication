const BASE_URL = "http://localhost:8080/courses";

// Add Course
document.getElementById("courseForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const course_name = document.getElementById("courseName").value;
  const description = document.getElementById("courseDescription").value;
  const credits = document.getElementById("courseCredits").value;

  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ course_name, description, credits })
  });

  if (response.ok) {
    alert("Course added successfully!");
    getCourses();
  } else {
    alert("Error adding course");
  }
});

// Get Courses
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

// Register Student
document.getElementById("registerForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const studentName = document.getElementById("studentName").value;
  const studentEmail = document.getElementById("studentEmail").value;
  const courseId = document.getElementById("courseId").value;

  const response = await fetch(BASE_URL + "/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ studentName, studentEmail, courseId })
  });

  if (response.ok) {
    alert("Student registered successfully!");
    getRegistrations();
  } else {
    alert("Error registering student");
  }
});

// Get Registrations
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