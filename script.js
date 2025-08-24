const courses = [
    { id: 1, title: "HTML Basics", description: "Learn HTML structure and elements." },
    { id: 2, title: "CSS Styling", description: "Learn CSS styling techniques." },
    { id: 3, title: "JavaScript Essentials", description: "Learn JavaScript basics for interactivity." }
];

let enrolledCourses = JSON.parse(localStorage.getItem("myCourses")) || [];

function loadHomePage() {
    const content = document.getElementById("content");
    content.innerHTML = "<h2>Available Courses</h2>";
    courses.forEach(course => {
        const card = document.createElement("div");
        card.className = "course-card";
        card.innerHTML = `
            <h3>${course.title}</h3>
            <p>${course.description}</p>
            <button onclick="enroll(${course.id})">Enroll</button>
        `;
        content.appendChild(card);
    });
}

function loadMyCourses() {
    const content = document.getElementById("content");
    content.innerHTML = "<h2>My Courses</h2>";
    if (enrolledCourses.length === 0) {
        content.innerHTML += "<p>No courses enrolled yet.</p>";
        return;
    }
    enrolledCourses.forEach(course => {
        const card = document.createElement("div");
        card.className = "course-card";
        card.innerHTML = `
            <h3>${course.title}</h3>
            <p>${course.description}</p>
            <button onclick="startCourse(${course.id})">Start Course</button>
        `;
        content.appendChild(card);
    });
}

function enroll(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (!enrolledCourses.find(c => c.id === courseId)) {
        enrolledCourses.push(course);
        localStorage.setItem("myCourses", JSON.stringify(enrolledCourses));
        alert("Course enrolled successfully!");
    } else {
        alert("Already enrolled!");
    }
}

function startCourse(courseId) {
    const course = courses.find(c => c.id === courseId);
    const content = document.getElementById("content");
    content.innerHTML = `
        <h2>${course.title}</h2>
        <p>Lesson content goes here...</p>
        <video controls width="100%">
            <source src="sample-video.mp4" type="video/mp4">
            Your browser does not support the video tag.
        </video>
    `;
}

document.getElementById("home-link").addEventListener("click", loadHomePage);
document.getElementById("my-courses-link").addEventListener("click", loadMyCourses);

loadHomePage();