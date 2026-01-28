let jobList = document.getElementById("jobList");
let searchInput = document.getElementById("searchInput");
let allJobs = [];
let isGuest = window.location.search.includes("guest=true");

const guestModal = document.getElementById("guestModal");
const loginBtn = document.getElementById("loginBtn");
const closeBtn = document.getElementById("closeBtn");

async function showdata() {
    try {
        let response = await fetch("db.json");
        let data = await response.json();

        let dbJobs = data.jobs || [];

        let newJobs = JSON.parse(localStorage.getItem("newJobs") || "[]");

        allJobs = dbJobs.concat(newJobs);

        displayJobs(allJobs);
    } catch (error) {
        console.error("Error loading jobs:", error);
    }
}

function displayJobs(jobs) {
    jobList.innerHTML = "";

    if (jobs.length === 0) {
        jobList.innerHTML = `<p class="no-jobs">No jobs found</p>`;
        return;
    }

    jobs.forEach(element => {
        let jobcard = document.createElement("div");
        jobcard.classList.add("job-card");

        jobcard.innerHTML = `
            <h2>${element.companyName}</h2>
            <p><strong>Role:</strong> ${element.role}</p>
            <p><strong>Experience:</strong> ${element.experience}</p>
            <p><strong>Remote:</strong> ${element.remote}</p>
            <p><strong>Package:</strong> ${element.package}</p>
            <p><strong>Location:</strong> ${element.location}</p>
            <button class="apply-btn">Apply Now</button>
        `;

        let applyBtn = jobcard.querySelector(".apply-btn");

        if (isGuest) {
            applyBtn.addEventListener("click", () => {
                guestModal.style.display = "flex";
            });
        } else {
            applyBtn.addEventListener("click", () => {
                window.open(element.applyLink, "_blank");
            });
        }

        jobList.appendChild(jobcard);
    });
}

loginBtn.addEventListener("click", () => {
    window.location.href = "./login.html";
});

closeBtn.addEventListener("click", () => {
    guestModal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === guestModal) {
        guestModal.style.display = "none";
    }
});

searchInput.addEventListener("input", () => {
    let query = searchInput.value.toLowerCase();

    let filteredJobs = allJobs.filter(job =>
        job.companyName.toLowerCase().includes(query) ||
        job.role.toLowerCase().includes(query) ||
        job.experience.toLowerCase().includes(query) ||
        job.remote.toLowerCase().includes(query) ||
        job.package.toLowerCase().includes(query) ||
        job.location.toLowerCase().includes(query)
    );

    displayJobs(filteredJobs);
});

showdata();
