// script.js

// Wait for the DOM to load before running the script
document.addEventListener("DOMContentLoaded", () => {

// --- Page Navigation (Refactored for Smooth Scroll) ---
const pages = document.querySelectorAll(".page"); // This now *only* finds #page-feedback
const startTourBtn = document.getElementById("start-tour-btn");
// const goToFeedbackBtn = document.getElementById("go-to-feedback-btn");
const restartTourBtn = document.getElementById("restart-tour-btn");

// Find the main page sections
const lobbyPage = document.getElementById("page-lobby");
const galleryPage = document.getElementById("page-gallery");
const feedbackPage = document.getElementById("page-feedback");

function showPage(pageId) {
    // Hide all swappable "pages" (e.g., feedback)
    pages.forEach(page => {
        page.classList.remove("active");
    });
    
    // Explicitly hide the main sections
    lobbyPage.style.display = "none";
    galleryPage.style.display = "none"; // This line hides the gallery

    // Show the requested "view"
    if (pageId === "page-lobby") {
        // Show *only* the lobby
        lobbyPage.style.display = "flex";
        
        // And smooth scroll to the top
        window.scrollTo({ top: 0, behavior: "smooth" });

    } else if (pageId === "page-feedback") {
        // Show feedback page
        feedbackPage.classList.add("active");
        window.scrollTo(0, 0); // Instant scroll to top
    }
}

// 1. "Start Tour" button now SHOWS and SMOOTH SCROLLS
startTourBtn.addEventListener("click", () => {
    // FIRST, make the gallery visible
    galleryPage.style.display = "block";
    
    // THEN, tell the browser to scroll to it
    galleryPage.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

// 2. "Go to Feedback" button now shows the feedback page
// goToFeedbackBtn.addEventListener("click", (e) => {
//     e.preventDefault(); // Stop link from jumping
//     showPage("page-feedback");
// });

// 3. "Restart Tour" button now returns to the main page (lobby)
restartTourBtn.addEventListener("click", () => showPage("page-lobby"));

// --- End of Replaced Section ---

    // --- Music Toggle  ---
    const musicBtn = document.getElementById("music-toggle-btn");
    const music = document.getElementById("ambient-music");
    music.volume = 0.2; // Set a subtle volume

    musicBtn.addEventListener("click", () => {
        if (music.paused) {
            music.play();
            musicBtn.textContent = "Music: On";
        } else {
            music.pause();
            musicBtn.textContent = "Music: Off";
        }
    });

    // --- Page 2: Gallery Walkthrough & Scroll Animations [cite: 196, 201] ---
    const galleryContainer = document.getElementById("gallery-main");
    const feedbackFavoriteSelect = document.getElementById("visitor-favorite");

    // Group artworks by collection
    const collections = {
        renaissance: [],
        abstract: [],
        modern: []
    };

    artworks.forEach(art => {
        if (collections[art.collection]) {
            collections[art.collection].push(art);
        }
        // Populate feedback dropdown
        const option = document.createElement("option");
        option.value = art.title;
        option.textContent = art.title;
        feedbackFavoriteSelect.appendChild(option);
    });

    // Populate gallery
    for (const [collectionId, arts] of Object.entries(collections)) {
        const grid = document.querySelector(`#collection-${collectionId} .artwork-grid`);
        if (grid) {
            arts.forEach(art => {
                const card = document.createElement("div");
                card.className = "artwork-card";
                card.dataset.id = art.id; // Store ID for modal
                card.innerHTML = `
                    <img src="${art.image}" alt="${art.title}">
                    <div class="artwork-info">
                        <h4>${art.title}</h4>
                        <p>${art.artist}</p>
                    </div>
                `;
                grid.appendChild(card);
            });
        }
    }

    // Scroll-triggered animations using IntersectionObserver 
    const collectionSections = document.querySelectorAll(".collection-section");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, { threshold: 0.2 }); // Trigger when 20% is visible

    collectionSections.forEach(section => {
        observer.observe(section);
    });

    // --- Page 3: Artwork Focus Modal [cite: 203, 206] ---
    const modal = document.getElementById("artwork-modal");
    const closeBtn = modal.querySelector(".modal-close");

    galleryContainer.addEventListener("click", (e) => {
        const card = e.target.closest(".artwork-card");
        if (card) {
            const artId = card.dataset.id;
            const art = artworks.find(a => a.id === artId);
            if (art) {
                // Populate modal content dynamically 
                document.getElementById("modal-img").src = art.image;
                document.getElementById("modal-img").alt = art.title;
                document.getElementById("modal-title").textContent = art.title;
                document.getElementById("modal-artist").textContent = art.artist;
                document.getElementById("modal-year").textContent = art.year;
                document.getElementById("modal-medium").textContent = art.medium;
                document.getElementById("modal-desc").textContent = art.description; // [cite: 205]
                
                modal.style.display = "block";
            }
        }
    });

    function closeModal() {
        modal.style.display = "none";
    }

    closeBtn.addEventListener("click", closeModal);
    window.addEventListener("click", (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // --- Page 4: Feedback Form Validation  ---
    const feedbackForm = document.getElementById("feedback-form");
    const successModal = document.getElementById("feedback-success-modal");
    const successMessage = document.getElementById("feedback-success-message");
    const successModalClose = successModal.querySelector(".modal-close");

    feedbackForm.addEventListener("submit", (e) => {
        e.preventDefault(); // Stop form from submitting normally
        
        // Use HTML5 validation API
        if (feedbackForm.checkValidity()) {
            const visitorName = document.getElementById("visitor-name").value;
            
            // Show custom success modal [cite: 209]
            successMessage.textContent = `Thank you, ${visitorName}! Your reflection has been recorded.`;
            successModal.style.display = "block";
            
            feedbackForm.reset(); // Clear the form
        } else {
            // Browser will show default validation errors
            // or you can add custom error messages here
        }
    });
    
    successModalClose.addEventListener("click", () => {
        successModal.style.display = "none";
    });
    window.addEventListener("click", (e) => {
        if (e.target === successModal) {
            successModal.style.display = "none";
        }
    });

});