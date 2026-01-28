const addJobForm = document.getElementById("addJobForm");
const jobAddedModal = document.getElementById("jobAddedModal");
const closeJobModal = document.getElementById("closeJobModal");

addJobForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const newJob = {
        companyName: document.getElementById("companyName").value,
        role: document.getElementById("role").value,
        experience: document.getElementById("experience").value,
        remote: document.getElementById("remote").value,
        package: document.getElementById("package").value,
        location: document.getElementById("location").value,
        applyLink: document.getElementById("applyLink").value
    };

    let jobs = JSON.parse(localStorage.getItem("newJobs") || "[]");
    jobs.push(newJob);
    localStorage.setItem("newJobs", JSON.stringify(jobs));

    // Show custom modal
    jobAddedModal.style.display = "flex";

    addJobForm.reset();
});

// Close modal on button click
closeJobModal.addEventListener("click", () => {
    jobAddedModal.style.display = "none";
});

// Close modal if clicked outside
window.addEventListener("click", (e) => {
    if (e.target === jobAddedModal) {
        jobAddedModal.style.display = "none";
    }
});


addJobForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const newJob = {
        companyName: document.getElementById("companyName").value,
        role: document.getElementById("role").value,
        experience: document.getElementById("experience").value,
        remote: document.getElementById("remote").value,
        package: document.getElementById("package").value,
        location: document.getElementById("location").value,
        applyLink: document.getElementById("applyLink").value
    };

    try {
        let res = await fetch("http://localhost:3000/jobs", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newJob)
        });

        if (res.ok) {
            jobAddedModal.style.display = "flex";
            addJobForm.reset();
        } else {
            alert("Failed to add job");
        }
    } catch (error) {
        console.log(error);
    }
});
