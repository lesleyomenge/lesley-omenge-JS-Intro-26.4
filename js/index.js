const body = document.querySelector("body");

const newFooter = document.createElement("footer");
body.appendChild(newFooter);

const today = new Date();
const thisYear = today.getFullYear();
const footer = document.querySelector("footer");
const copyright = document.createElement("p");
copyright.innerHTML = `© Lesley Omenge ${thisYear}`;
footer.appendChild(copyright);

const skills = ["HTML", "CSS", "JavaScript", "Git", "GitHub","Figma", "DaVinci Resolve"];
const skillsSection = document.getElementById("skills");
const skillsList = skillsSection.querySelector("ul");
for (let i = 0; i < skills.length; i++) {
    const skill = document.createElement("li");
    skill.innerText = skills[i];
    skillsList.appendChild(skill);
}

fetch("https://api.github.com/users/lesleyomenge/repos")
    
    .then(function(response) {
        if (!response.ok) {
            throw new Error("Unable to load repositories");
        }
        return response.json();
    })

    .then(function(data) {
        const repositories = data;
        console.log(repositories);
    
        const projectSection = document.getElementById("projects");
        const projectList = projectSection.querySelector("ul");
    
        for (let i = 0; i < repositories.length; i++) {
            const project = document.createElement("li");
            project.innerText = repositories[i].name;
            projectList.appendChild(project);
        }
    })

    .catch(function(error){
        console.log(error);
        const projects = document.querySelector('#projects ul')
        projects.innerText = "Unable to load repositories. Try again later.";
    });

