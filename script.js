// Flashcard Data
const flashcardSets = {
    cpp: [
        { front: "What is C++?", back: "A general-purpose programming language known for efficiency and performance" },
        { front: "What are pointers?", back: "Variables that store memory addresses of other variables" },
        { front: "What is OOP?", back: "Object-Oriented Programming - paradigm based on objects and classes" },
        { front: "What is polymorphism?", back: "Ability of objects to take multiple forms or override methods" },
        { front: "What is encapsulation?", back: "Bundling data and methods within a class, hiding internal details" }
    ],
    java: [
        { front: "What is Java?", back: "A platform-independent, object-oriented programming language" },
        { front: "What is JVM?", back: "Java Virtual Machine - runs compiled Java bytecode" },
        { front: "What are classes?", back: "Blueprints for creating objects with attributes and methods" },
        { front: "What is inheritance?", back: "Mechanism where a class inherits properties from another class" },
        { front: "What is an interface?", back: "A contract that defines methods a class must implement" }
    ],
    python: [
        { front: "What is Python?", back: "An interpreted, high-level programming language known for simplicity" },
        { front: "What are lists?", back: "Ordered, mutable collections that can hold multiple data types" },
        { front: "What are dictionaries?", back: "Unordered collections of key-value pairs" },
        { front: "What is a function?", back: "A reusable block of code that performs a specific task" },
        { front: "What are decorators?", back: "Functions that modify or enhance other functions or classes" }
    ],
    html: [
        { front: "What is HTML?", back: "HyperText Markup Language used to create web pages" },
        { front: "What is a semantic tag?", back: "HTML tags that clearly describe their meaning (header, footer, article)" },
        { front: "What is the head tag?", back: "Contains metadata, links, and scripts not directly displayed" },
        { front: "What are attributes?", back: "Additional information provided to HTML elements" },
        { front: "What is responsive design?", back: "Design that adapts to different screen sizes and devices" }
    ]
};

let currentSet = 'cpp';
let currentCardIndex = 0;
let isFlipped = false;

// Initialize Flashcards
function initFlashcards() {
    loadFlashcardSet('cpp');
    setupFlashcardListeners();
}

// Load flashcard set
function loadFlashcardSet(setName) {
    currentSet = setName;
    currentCardIndex = 0;
    isFlipped = false;
    
    // Update active button
    document.querySelectorAll('.flashcard-selector').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-set="${setName}"]`).classList.add('active');
    
    displayFlashcard();
    updateProgress();
}

// Display current flashcard
function displayFlashcard() {
    const card = flashcardSets[currentSet][currentCardIndex];
    const flashcard = document.querySelector('.flashcard');
    const front = document.querySelector('.flashcard-front');
    const back = document.querySelector('.flashcard-back');
    
    front.textContent = card.front;
    back.textContent = card.back;
    
    flashcard.classList.remove('flipped');
    isFlipped = false;
    
    updateNavigationButtons();
    updateProgress();
}

// Flip flashcard
function flipFlashcard() {
    const flashcard = document.querySelector('.flashcard');
    flashcard.classList.toggle('flipped');
    isFlipped = !isFlipped;
}

// Next card
function nextCard() {
    if (currentCardIndex < flashcardSets[currentSet].length - 1) {
        currentCardIndex++;
        displayFlashcard();
    }
}

// Previous card
function prevCard() {
    if (currentCardIndex > 0) {
        currentCardIndex--;
        displayFlashcard();
    }
}

// Update navigation buttons
function updateNavigationButtons() {
    const prevBtn = document.querySelector('[data-action="prev"]');
    const nextBtn = document.querySelector('[data-action="next"]');
    
    prevBtn.disabled = currentCardIndex === 0;
    nextBtn.disabled = currentCardIndex === flashcardSets[currentSet].length - 1;
}

// Update progress bar
function updateProgress() {
    const total = flashcardSets[currentSet].length;
    const progress = ((currentCardIndex + 1) / total) * 100;
    
    document.querySelector('.flashcard-progress-bar').style.width = progress + '%';
    document.querySelector('.flashcard-counter').textContent = 
        `Card ${currentCardIndex + 1} of ${total}`;
}

// Setup flashcard listeners
function setupFlashcardListeners() {
    // Click to flip
    document.querySelector('.flashcard').addEventListener('click', flipFlashcard);
    
    // Navigation buttons
    document.querySelector('[data-action="prev"]').addEventListener('click', prevCard);
    document.querySelector('[data-action="next"]').addEventListener('click', nextCard);
    
    // Set selectors
    document.querySelectorAll('.flashcard-selector').forEach(btn => {
        btn.addEventListener('click', () => {
            loadFlashcardSet(btn.dataset.set);
        });
    });
}

// Smooth scrolling for navigation links
document.addEventListener('DOMContentLoaded', () => {
    initFlashcards();
    setupFlipCards();
    
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add scroll animation to elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.stat, .skill-bar, .trait-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for reaching out! I will get back to you soon.');
            this.reset();
        });
    }

    // CTA Button scroll
    const viewWorkBtn = document.querySelector('.btn-primary');
    if (viewWorkBtn) {
        viewWorkBtn.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector('#projects').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }

    // Get In Touch button - Find the secondary button in hero
    const contactButtons = document.querySelectorAll('.btn-secondary');
    if (contactButtons[0]) {
        contactButtons[0].addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector('#contact').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }
});

// Setup Flip Cards for Creative Gallery and Projects
function setupFlipCards() {
    // Creative gallery flip
    document.querySelectorAll('.skill-item').forEach(item => {
        item.addEventListener('click', function() {
            this.classList.toggle('flipped');
        });
    });

    // Project cards flip
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('click', function() {
            this.classList.toggle('flipped');
        });
    });
}
