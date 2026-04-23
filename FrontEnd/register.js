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
  } else {
    alert("Error registering student");
  }
});
