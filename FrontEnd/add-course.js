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
  } else {
    alert("Error adding course");
  }
});
