const yearFilter = document.getElementById('yearFilter');
const categoryFilter = document.getElementById('categoryFilter');
const projects = document.querySelectorAll('.project-card');

function filterProjects() {
    const year = yearFilter.value;
    const category = categoryFilter.value;

    projects.forEach(project => {
        const matchYear = year === "all" || project.dataset.year === year;
        const matchCategory = category === "all" || project.dataset.category === category;

        if (matchYear && matchCategory) {
            project.style.display = "block";
        } else {
            project.style.display = "none";
        }
    });
}

yearFilter.addEventListener('change', filterProjects);
categoryFilter.addEventListener('change', filterProjects);

document.querySelectorAll('.toggle').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.closest('.project-card').classList.toggle('active');
    });
});