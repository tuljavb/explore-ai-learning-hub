
// ----------------------------------------
// 1. START LEARNING BUTTON
// ----------------------------------------

// Find the existing Start Learning button
const startButton = document.getElementById("start");

// Display a welcome message when clicked
startButton.addEventListener("click", () => {
    alert("Welcome to Explore AI!");
});


// ----------------------------------------
// 2. CURRICULUM DATA
// ----------------------------------------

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

// Find the HTML containers using their IDs
const curriculum = document.getElementById("curriculum");
const lessonContent = document.getElementById("lesson-content");


// ----------------------------------------
// 3. GENERATE CURRICULUM NAVIGATION
// ----------------------------------------

// Loop through all curriculum weeks
weeks.forEach((topic, index) => {

    // Create an expandable HTML section
    const week = document.createElement("details");

    // Create the clickable week heading
    const heading = document.createElement("summary");

    // Array indexes start at zero, so add 1
    heading.textContent = `Week ${index + 1}: ${topic}`;

    // Insert the heading into the expandable section
    week.appendChild(heading);

    // Generate five lesson buttons for each week
    for (let day = 1; day <= 5; day++) {

        // Create a new HTML button
        const button = document.createElement("button");
        button.textContent = `Day ${day}`;

        // Retrieve the selected lesson when clicked
        button.addEventListener("click", () => {
            loadLesson(index + 1, day);
        });

        // Insert the button into the week section
        week.appendChild(button);
    }

    // Add the week section to the navigation menu
    curriculum.appendChild(week);
});


// ----------------------------------------
// 4. RETRIEVE AND DISPLAY LESSON DATA
// ----------------------------------------

// Async allows the function to wait for data retrieval
async function loadLesson(week, day) {

    try {

        // Retrieve the JSON file from the website
        const response = await fetch("./lessons.json");

        // Check whether the file was retrieved successfully
        if (!response.ok) {
            throw new Error("Unable to load lessons");
        }

        // Convert JSON data into a JavaScript array
        const lessons = await response.json();

        // Find the lesson matching the selected week and day
        const lesson = lessons.find(
            item => item.week === week && item.day === day
        );

        // Clear the previously displayed lesson
        lessonContent.textContent = "";

        // Display a message if the lesson is not available
        if (!lesson) {
            lessonContent.textContent = "Lesson coming soon.";
            return;
        }

        // Create and display the lesson heading
        const title = document.createElement("h2");
        title.textContent = lesson.title;
        lessonContent.appendChild(title);

        // Create and display the main lesson content
        const content = document.createElement("p");
        content.textContent = lesson.content;
        lessonContent.appendChild(content);

        // Create a heading for handwritten notes
        const notesHeading = document.createElement("h3");
        notesHeading.textContent = "Write this in your notebook";
        lessonContent.appendChild(notesHeading);

        // Create an unordered list for key takeaways
        const notesList = document.createElement("ul");

        // Convert each takeaway into a list item
        lesson.keyTakeaways.forEach(takeaway => {
            const item = document.createElement("li");
            item.textContent = takeaway;
            notesList.appendChild(item);
        });

        // Display the completed list
        lessonContent.appendChild(notesList);

        // Display a practical example if available
        if (lesson.example) {

            // Create the example heading
            const heading = document.createElement("h3");
            heading.textContent = "Practical Example";
            lessonContent.appendChild(heading);

            // Display the example text
            const example = document.createElement("p");
            example.textContent = lesson.example;
            lessonContent.appendChild(example);
        }

        // Display a revision question if available
        if (lesson.revisionQuestion) {

            // Create the revision section heading
            const heading = document.createElement("h3");
            heading.textContent = "Revision Question";
            lessonContent.appendChild(heading);

            // Display the question
            const question = document.createElement("p");
            question.textContent = lesson.revisionQuestion;
            lessonContent.appendChild(question);
        }

    } catch (error) {

        // Display a friendly message if something fails
        lessonContent.textContent = "Unable to load lesson.";

        // Log technical details in the browser console
        console.error(error);
    }
}

// Locate the search box and results container
const searchInput = document.getElementById("lesson-search");
const searchResults = document.getElementById("search-results");

// Load lesson data once for searching
let searchableLessons = [];

async function initializeSearch() {
    try {
        const response = await fetch("./lessons.json");

        if (!response.ok) {
            throw new Error("Unable to load lessons");
        }

        searchableLessons = await response.json();

        // Enable searching after lessons are loaded
        searchInput.addEventListener("input", searchLessons);

        // Handle text entered before loading finished
        searchLessons();

    } catch (error) {
        searchResults.textContent = "Search unavailable.";
        console.error(error);
    }
}

// Search whenever the user enters text
function searchLessons() {

    // Normalize text for case-insensitive searching
    const query = searchInput.value.trim().toLowerCase();

    // Clear previous search results
    searchResults.textContent = "";

    // Do not display results for an empty query
    if (!query) return;

    // Find lessons containing the search term
    const matches = searchableLessons.filter(lesson => {

        const searchableText = [
            lesson.title,
            lesson.content,
            lesson.example,
            lesson.revisionQuestion,
            ...(lesson.keyTakeaways || [])
        ].join(" ").toLowerCase();

        return searchableText.includes(query);
    });

    // Handle searches without matching lessons
    if (matches.length === 0) {
        searchResults.textContent = "No lessons found.";
        return;
    }

    // Create a clickable button for each matching lesson
    matches.forEach(lesson => {

        const button = document.createElement("button");

        button.textContent =
            `Week ${lesson.week}, Day ${lesson.day}: ${lesson.title}`;

        // Reuse the existing lesson-loading function
        button.addEventListener("click", () => {
            loadLesson(lesson.week, lesson.day);
        });

        searchResults.appendChild(button);
    });
}

// Initialize search functionality
initializeSearch();
