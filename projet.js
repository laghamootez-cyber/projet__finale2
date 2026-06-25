// Get DOM Elements
const loginModal = document.getElementById('loginModal');
const openLoginBtn = document.getElementById('openLoginBtn');
const closeModalBtn = document.getElementById('closeModalBtn');
const loginForm = document.getElementById('loginForm');

// Open Modal
openLoginBtn.addEventListener('click', () => {
    loginModal.style.display = 'flex';
});

// Close Modal when clicking X
closeModalBtn.addEventListener('click', () => {
    loginModal.style.display = 'none';
});

// Close Modal when clicking outside the box
window.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        loginModal.style.display = 'none';
    }
});

// Handle Form Submission
loginForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Stop page from reloading
    
    const email = document.getElementById('email').value;
    
    // Simple notification feedback
    alert(`Welcome back, ${email}! You have successfully logged in.`);
    
    // Hide modal and clear form
    loginModal.style.display = 'none';
    loginForm.reset();
});