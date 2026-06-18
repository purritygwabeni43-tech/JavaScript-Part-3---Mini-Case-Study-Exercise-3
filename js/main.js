
const VALID_USERNAME = "admin";
const VALID_PASSWORD = "1234";

function validateLogin(e) {
  // 1. Prevent default form submission
  e.preventDefault();
  
  // 2. Get input values
  const username = document.getElementById('uname').value.trim();
  const password = document.getElementById('pwd').value;
  
  // 3. Validate credentials
  if (username === VALID_USERNAME && password === VALID_PASSWORD) {
    alert('Login successful!');
    window.location.href = 'index.html';

  } else {
    // 4. Show modal for incorrect login
    showModal();
  }
}

function showModal() {
  const modal = document.querySelector('.modal');
  const bgContainer = document.querySelector('.bg-container');
  
  modal.classList.add('show');
  bgContainer.classList.add('show-overlay');
}

function dismissModal() {
  const modal = document.querySelector('.modal');
  const bgContainer = document.querySelector('.bg-container');
  
  modal.classList.remove('show');
  bgContainer.classList.remove('show-overlay');
  
  //  clear password field
  document.getElementById('pwd').value = '';
}

function toggleNav() {
  const sidebar = document.querySelector('.nav-sidebar');
  const toggleBtn = document.querySelector('.btn-toggle-nav');
  
  // Toggle sidebar width between 50px and 272px
  sidebar.classList.toggle('open');
  
  // 2. Rotate button 90deg when sidebar is expanded
  toggleBtn.classList.toggle('rotate');
}