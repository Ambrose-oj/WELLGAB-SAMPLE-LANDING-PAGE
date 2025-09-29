
const hamburgerIcon = document.getElementById('hamburger-icon');
const closeIcon = document.getElementById('close-icon');
const sideBar = document.querySelector('.mobile-nav-links');

hamburgerIcon.addEventListener('click', () => {
    hamburgerIcon.style.display = 'none'; 
    closeIcon.style.display = 'block'; 
    sideBar.style.display = 'flex';
});


// 3. Add a click event listener to the close icon
closeIcon.addEventListener('click', () => {
    hamburgerIcon.style.display = 'block'; // Show the hamburger icon
    closeIcon.style.display = 'none'; // Hide the close icon
    sideBar.style.display = 'none';
});