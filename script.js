// StudySync Main Script
const API_URL = 'http://localhost:5000/api';

document.addEventListener('DOMContentLoaded', () => {
    
    // Check Auth State
    const token = localStorage.getItem('token');
    const userProfileEl = document.querySelector('.user-profile');
    if (userProfileEl) {
        if (!token) {
            userProfileEl.style.display = 'none';
        } else {
            // Optional: extract initials from stored user data if we saved it
            const user = JSON.parse(localStorage.getItem('user') || '{}');
            if(user.name) {
                userProfileEl.textContent = user.name.substring(0, 2).toUpperCase();
            }
        }
    }

    // Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    if(navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 10) {
                navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
            } else {
                navbar.style.boxShadow = '0 1px 0 var(--border)';
            }
        });
    }

    // Mobile Menu Toggle (Simplified)
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    if(mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            const navLinks = document.querySelector('.nav-links');
            if(navLinks) {
                navLinks.classList.toggle('d-none');
                navLinks.classList.toggle('d-md-flex');
                if(!navLinks.classList.contains('d-none')) {
                    navLinks.style.position = 'absolute';
                    navLinks.style.top = '4.5rem';
                    navLinks.style.left = '0';
                    navLinks.style.right = '0';
                    navLinks.style.background = 'var(--surface)';
                    navLinks.style.flexDirection = 'column';
                    navLinks.style.padding = '1rem';
                    navLinks.style.boxShadow = 'var(--shadow-md)';
                } else {
                    navLinks.style.position = 'static';
                    navLinks.style.flexDirection = 'row';
                }
            }
        });
    }

    // Login/Register Toggle
    const toggleRegister = document.getElementById('toggleRegister');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if(toggleRegister && loginForm && registerForm) {
        toggleRegister.addEventListener('click', () => {
            if(loginForm.style.display === 'none') {
                loginForm.style.display = 'block';
                registerForm.style.display = 'none';
                toggleRegister.textContent = 'Register Now';
                document.querySelector('.auth-card h2').textContent = 'Welcome Back';
                document.querySelector('.auth-card p').textContent = 'Login to access your personalized resources.';
            } else {
                loginForm.style.display = 'none';
                registerForm.style.display = 'block';
                toggleRegister.textContent = 'Login to existing account';
                document.querySelector('.auth-card h2').textContent = 'Create Account';
                document.querySelector('.auth-card p').textContent = 'Join StudySync and discover the best academic resources.';
            }
        });

        // Handle Login
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            try {
                const res = await fetch(`${API_URL}/login`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password })
                });
                const data = await res.json();
                if(res.ok) {
                    localStorage.setItem('token', data.token);
                    localStorage.setItem('user', JSON.stringify(data));
                    window.location.href = 'dashboard.html';
                } else {
                    alert(data.message || 'Login failed');
                }
            } catch (err) {
                console.error(err);
                alert('Server error connection failed.');
            }
        });

        // Handle Register
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = document.getElementById('regName').value;
            const email = document.getElementById('regEmail').value;
            const password = document.getElementById('regPassword').value;

            try {
                const res = await fetch(`${API_URL}/register`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email, password })
                });
                const data = await res.json();
                if(res.ok) {
                    localStorage.setItem('token', data.token);
                    localStorage.setItem('user', JSON.stringify(data));
                    window.location.href = 'dashboard.html';
                } else {
                    alert(data.message || 'Registration failed');
                }
            } catch (err) {
                console.error(err);
                alert('Server error connection failed.');
            }
        });
    }

    // Upload Form Handling
    const uploadForm = document.getElementById('uploadForm');
    if(uploadForm) {
        uploadForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            if(!token) {
                alert("You must be logged in to upload!");
                window.location.href = 'login.html';
                return;
            }

            const title = document.getElementById('resTitle').value;
            const description = document.getElementById('resDesc').value;
            const department = document.getElementById('resDept').value;
            const semester = document.getElementById('resSem').value;
            const subject = document.getElementById('resSubject').value;
            const resType = document.getElementById('resType').value;
            
            // If user browsed local file, in a real app you'd use FormData and backend multer.
            // But API takes file_link string right now. So we'll use the link input or mock a link if they drag dropped.
            let file_link = document.getElementById('resLink').value;
            if(!file_link) {
                // mock file link if they selected file from dragged input instead of url
                const fileInput = document.getElementById('fileInput');
                if(fileInput.files.length > 0) {
                    file_link = "https://studysync.local/uploads/" + fileInput.files[0].name;
                } else {
                    alert("Please provide a file or a shared link.");
                    return;
                }
            }

            try {
                const res = await fetch(`${API_URL}/resources/upload`, {
                    method: 'POST',
                    headers: { 
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ title, description, department, semester, subject, file_link })
                });
                const data = await res.json();
                if(res.ok) {
                    alert('Resource published successfully!');
                    window.location.href = 'search.html';
                } else {
                    alert(data.message || 'Upload failed');
                }
            } catch (err) {
                console.error(err);
                alert('Server error connection failed.');
            }
        });

        // File Upload Drag and Drop interactions
        const dropZone = document.getElementById('dropZone');
        const fileInput = document.getElementById('fileInput');
        const browseBtn = document.getElementById('browseBtn');
        const fileNameDisplay = document.getElementById('fileNameDisplay');

        if(dropZone && fileInput && browseBtn) {
            browseBtn.addEventListener('click', () => fileInput.click());

            fileInput.addEventListener('change', (e) => {
                if(e.target.files.length > 0) {
                    showFileName(e.target.files[0].name);
                }
            });

            dropZone.addEventListener('dragover', (e) => {
                e.preventDefault();
                dropZone.classList.add('dragover');
                dropZone.style.border = '2px dashed var(--primary)';
                dropZone.style.background = 'rgba(79, 70, 229, 0.05)';
            });

            dropZone.addEventListener('dragleave', (e) => {
                e.preventDefault();
                dropZone.classList.remove('dragover');
                dropZone.style.border = '2px dashed var(--border)';
                dropZone.style.background = '#f8fafc';
            });

            dropZone.addEventListener('drop', (e) => {
                e.preventDefault();
                dropZone.classList.remove('dragover');
                dropZone.style.border = '2px dashed var(--border)';
                dropZone.style.background = '#f8fafc';
                
                if(e.dataTransfer.files.length > 0) {
                    fileInput.files = e.dataTransfer.files;
                    showFileName(e.dataTransfer.files[0].name);
                }
            });

            function showFileName(name) {
                if(fileNameDisplay) {
                    fileNameDisplay.textContent = `Selected File: ${name}`;
                    fileNameDisplay.style.display = 'block';
                }
            }
        }
    }

    // Load Resources on Search or Dashboard Pages
    const resultsContainer = document.querySelector('.grid-cards');
    if (resultsContainer && window.location.pathname.includes('search.html')) {
        // Clear dummy data
        resultsContainer.innerHTML = '<p>Loading resources...</p>';
        
        fetch(`${API_URL}/resources`)
            .then(res => res.json())
            .then(data => {
                if(data.length === 0) {
                    resultsContainer.innerHTML = '<p>No resources found.</p>';
                } else {
                    resultsContainer.innerHTML = ''; // clear
                    data.forEach(item => {
                        const card = document.createElement('div');
                        card.className = 'card';
                        
                        let badgeClass = 'pdf';
                        let badgeText = 'PDF';
                        if(item.file_link && item.file_link.includes('ppt')) { badgeClass = 'ppt'; badgeText = 'PPT'; }
                        
                        card.innerHTML = `
                            <span class="card-badge ${badgeClass}">${badgeText}</span>
                            <div class="card-img"><i class="fa-regular fa-file"></i></div>
                            <div class="card-content">
                                <div class="card-title">${item.title}</div>
                                <div class="card-desc">${item.description || item.subject}</div>
                                <div class="card-meta">
                                    <span><i class="fa-solid fa-graduation-cap"></i> ${item.department} Sem ${item.semester}</span>
                                    <div class="rating"><i class="fa-solid fa-star"></i> ${parseFloat(item.rating).toFixed(1)}</div>
                                </div>
                                <a href="${item.file_link}" target="_blank" class="btn btn-primary" style="width: 100%; text-align: center;"><i class="fa-solid fa-link"></i> Open Link</a>
                            </div>
                        `;
                        resultsContainer.appendChild(card);
                    });
                }
            }).catch(err => {
                console.error(err);
                resultsContainer.innerHTML = '<p>Failed to load resources from server.</p>';
            });
    }

    // Hero Search Enter Key dummy handle
    const heroSearch = document.getElementById('heroSearch');
    if(heroSearch) {
        heroSearch.addEventListener('keypress', (e) => {
            if(e.key === 'Enter') {
                window.location.href = 'search.html?q=' + encodeURIComponent(e.target.value);
            }
        });
    }

});
