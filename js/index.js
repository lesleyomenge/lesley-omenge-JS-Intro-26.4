// Create the footer and display the current year
const body = document.querySelector("body");

const newFooter = document.createElement("footer");
body.appendChild(newFooter);

const today = new Date();
const thisYear = today.getFullYear();
const footer = document.querySelector("footer");
const copyright = document.createElement("p");
copyright.innerHTML = `© Lesley Omenge ${thisYear}`;
footer.appendChild(copyright);

// Display skills

const skills = ["HTML", "CSS", "JavaScript", "Git", "GitHub","Figma", "DaVinci Resolve"];
const skillsSection = document.getElementById("skills");
const skillsList = skillsSection.querySelector("ul");
for (let i = 0; i < skills.length; i++) {
    const skill = document.createElement("li");
    skill.innerText = skills[i];
    skillsList.appendChild(skill);
}

// Handle message form submission

const messageForm = document.querySelector('form[name="leave_message"]');
messageForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const usersName = event.target.usersName.value;
    const usersEmail = event.target.usersEmail.value;
    const usersMessage = event.target.usersMessage.value; 
    console.log(usersName, usersEmail, usersMessage);

    const messageSection = document.getElementById("messages");
    const messageList = messageSection.querySelector("ul");
    const newMessage = document.createElement('li');
    newMessage.innerHTML = `<a href="mailto:${usersEmail}">${usersName}</a> <span>${usersMessage}</span>`;

    const removeButton = document.createElement('button');
    removeButton.innerText = "remove";
    removeButton.setAttribute("type", "button");
    removeButton.addEventListener("click", function(event) {
        const entry = event.target.parentNode;
        entry.remove();

        if (messageList.children.length === 0) {
            messageSection.hidden = true;
        }
    });

    newMessage.appendChild(removeButton);
    messageList.appendChild(newMessage);

    messageSection.hidden = false;
    
    messageForm.reset();
});

// Fetch repositories from the GitHub API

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