
document.getElementById("start")
    .addEventListener("click", () => {
        alert("Welcome to Explore AI!");
    });

    // Store the names of all 10 curriculum weeks
const weeks = [
    "AI Fundamentals",
    "How LLMs Work",
    "Prompt Engineering",
    "AI for Product Management",
    "AI for QA and Test Automation",
    "AI for Data Analysis and Coding",
    "AI Agents and Workflow Automation",
    "RAG, Embeddings and Vector Databases",
    "MCP, APIs and AI Integration",
    "AI Evaluation, Governance and Adoption"
];

// Find the navigation and lesson containers
const curriculum = document.getElementById("curriculum");
const lessonContent = document.getElementById("lesson-content");

// Loop through each curriculum week
weeks.forEach((topic, index) => {

    // Create an expandable section for the week
    const week = document.createElement("details");

    // Create the clickable week heading
    const heading = document.createElement("summary");
    heading.textContent = `Week ${index + 1}: ${topic}`;
    week.appendChild(heading);

    // Create five lesson buttons for each week
    for (let day = 1; day <= 5; day++) {
        const button = document.createElement("button");
        button.textContent = `Day ${day}`;

        // Display the selected lesson when clicked
        button.addEventListener("click", () => {
            lessonContent.textContent =
                `Week ${index + 1} - Day ${day}`;
        });

        // Add the lesson button to the week
        week.appendChild(button);
    }

    // Add the completed week to the navigation
    curriculum.appendChild(week);
});