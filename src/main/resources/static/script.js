// --- Main App Logic for Man Mitra ---

document.addEventListener('DOMContentLoaded', () => {
    
   // --- LOGIN PAGE LOGIC ---
    const signInForm = document.getElementById('signInForm');
    if (signInForm) {
        signInForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            const loginData = {
                email: email,
                password: password
            };

            fetch('http://localhost:8082/api/v1/student/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(loginData)
            })
            .then(function(response) {
                if (response.ok) {
                    return response.json();
                } else {
                    throw new Error('Login failed! Check your email and password.');
                }
            })
            .then(function(loggedInStudent) {
    	        // Login successful, nickname save kar rahe hain
                localStorage.setItem('userNickname', loggedInStudent.nickname);
                
                // Dashboard par bhej rahe hain
                window.location.href = 'dashboard.html';
            })
            .catch(function(error) {
             console.error('Login Error:', error);
                alert(error.message);
            });
        });
    }

   // --- COUNSELLOR LOGIN LOGIC ---
    const counsellorLoginForm = document.getElementById('counsellorLoginForm');
    if (counsellorLoginForm) {
        counsellorLoginForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const email = counsellorLoginForm.querySelector('input[type="email"]').value;
            const password = counsellorLoginForm.querySelector('input[type="password"]').value;

            const loginData = {
                email: email,
                password: password
            };

            fetch('http://localhost:8082/api/v1/counsellor/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
             },
                body: JSON.stringify(loginData)
            })
            .then(function(response) {
                if (response.ok) {
                   return response.json();
                } else {
                    return response.text().then(function(errorMessage) {
                        throw new Error(errorMessage);
                    });
                }
s         })
            .then(function(loggedInCounsellor) {
        
                // Login successful, hum counsellor ka naam save kar sakte hain (agar zaroorat ho)
                // localStorage.setItem('counsellorName', loggedInCounsellor.fullName);
                
                alert('Login successful! Welcome, ' + loggedInCounsellor.fullName);
                window.location.href = 'counsellor-dashboard.html';
            })
            .catch(function(error) {
                console.error('Counsellor Login Error:', error);
                alert('Login Failed: ' + error.message);
            });
        });
    }
    // --- REGISTRATION PAGE LOGIC ---
    const studentForm = document.getElementById('student-form');
    if (studentForm) {
        const tabButtons = document.querySelectorAll('.tab-button');
        const regForms = document.querySelectorAll('.registration-form');

        tabButtons.forEach(button => {
            button.addEventListener('click', () => {
                tabButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                const formId = button.getAttribute('data-form');
                regForms.forEach(form => {
                    if (form.id === formId) {
                        form.classList.add('active');
                    } else {
                        form.classList.remove('active');
                    }
                });
            });
        });

        // --- STUDENT REGISTRATION FORM (BACKEND WALA CODE) ---
        studentForm.addEventListener('submit', function(e) {
            e.preventDefault();

            var studentPassword = document.getElementById('student-password').value;
            var studentConfirmPassword = document.getElementById('student-confirm-password').value;
            
            if (studentPassword !== studentConfirmPassword) {
                alert("Passwords do not match. Please try again.");
                return;
            }

            var nickname = document.getElementById('student-nickname').value;
            var email = studentForm.querySelector('input[type="email"]').value;
            var age = studentForm.querySelector('input[type="number"]').value;
            var college = studentForm.querySelector('input[type="text"][placeholder="College / School Name"]').value;

            const registrationData = {
                nickname: nickname,
                email: email,
                password: studentPassword,
                age: age,
                college: college
            };

            fetch('http://localhost:8082/api/v1/student/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(registrationData)
            })
            .then(function(response) {
                if (response.ok) {
                    return response.json();
                } else {
                    return response.text().then(function(text) {
                        throw new Error('Registration failed! Email might already be in use.');
                    });
                }
            })
            .then(function(savedStudent) {
                localStorage.setItem('userNickname', savedStudent.nickname);
                alert("Registration successful! Welcome to Man Mitra.");
                window.location.href = 'dashboard.html';
            })
            .catch(function(error) {
                console.error('Registration Error:', error);
                alert(error.message);
            });
        });
        // --- STUDENT REGISTRATION CODE ---

        // Replaced counsellorForm handler as requested (file upload using FormData)
        const counsellorForm = document.getElementById('counsellor-form');
        counsellorForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // File upload ke liye humein 'FormData' ka istemaal karna padta hai
            const formData = new FormData();
            
            // Form se saara data nikaal rahe hain
            const email = counsellorForm.querySelector('input[type="email"]').value;
            const fullName = counsellorForm.querySelector('input[type="text"][placeholder="Full Name"]').value;
            const password = counsellorForm.querySelector('input[type="password"]').value;
            const profession = counsellorForm.querySelector('input[type="text"][placeholder*="Profession"]').value;
            const degreeFile = counsellorForm.querySelector('input[type="file"]').files[0];

            // Data ko FormData object mein daal rahe hain
            formData.append('email', email);
            formData.append('fullName', fullName);
            formData.append('password', password);
            formData.append('profession', profession);
            formData.append('degreeFile', degreeFile);

            // Backend API ko call kar rahe hain (Port 8081 par)
            fetch('http://localhost:8082/api/v1/counsellor/register', {
                method: 'POST',
                // File upload ke liye 'headers' nahi lagate, browser khud laga deta hai
                body: formData 
            })
            .then(function(response) {
                if (response.ok) {
                    return response.json();
                } else {
                    throw new Error('Registration failed! Email might already be in use.');
                }
            })
            .then(function(savedCounsellor) {
                alert("Thank you for your submission. Your profile will be reviewed by the administration.");
                counsellorForm.reset();
            })
            .catch(function(error) {
                console.error('Counsellor Registration Error:', error);
                alert(error.message);
            });
        });
    }

    // --- STUDENT DASHBOARD LOGIC ---
    const dashboardHeader = document.querySelector('.dashboard-header h2');
    if (dashboardHeader) {
        const nickname = localStorage.getItem('userNickname');
        const welcomeName = nickname ? nickname : 'Sunflower';
        dashboardHeader.innerHTML = `Hi ${welcomeName}, <span class="welcome-text">glad to see you today!</span>`;
    }
    const moodOptions = document.querySelectorAll('.mood-option');
    if (moodOptions.length > 0) {
        moodOptions.forEach(option => {
            option.addEventListener('click', () => {
                const selectedMood = option.getAttribute('data-mood');
                window.location.href = `activities.html?mood=${selectedMood}`;
            });
        });
    }
    
    // --- COUNSELLOR DASHBOARD LOGIC (IMPROVED) ---
    const counsellorDashboard = document.querySelector('.counsellor-dashboard-container');
    if (counsellorDashboard) {
        const requestsListContainer = document.getElementById('session-requests-list');
        const actionModal = document.getElementById('action-modal');
        const closeModalBtn = document.getElementById('close-action-modal');
        const modalTitle = document.getElementById('modal-title');
        const modalBody = document.getElementById('modal-body');
        const modalConfirmBtn = document.getElementById('modal-confirm-btn');

        

        let currentRequest = null;

       // --- COUNSELLOR DASHBOARD LOGIC (IMPROVED) ---
    const counsellorDashboard = document.querySelector('.counsellor-dashboard-container');
    if (counsellorDashboard) {
        const requestsListContainer = document.getElementById('session-requests-list');
        const actionModal = document.getElementById('action-modal');
        const closeModalBtn = document.getElementById('close-action-modal');
        const modalTitle = document.getElementById('modal-title');
        const modalBody = document.getElementById('modal-body');
        const modalConfirmBtn = document.getElementById('modal-confirm-btn');

        let currentAppointments = [];
        let currentRequest = null;

       
        function renderRequests() {
            
            fetch('http://localhost:8082/api/v1/appointment/pending')
                .then(response => response.json())
                .then(data => {
                    currentAppointments = data; 
                    requestsListContainer.innerHTML = '';
                    
                    if (currentAppointments.length === 0) {
                        requestsListContainer.innerHTML = '<p>No new session requests.</p>';
                        return;
                    }

                    currentAppointments.forEach(req => {
                        const item = document.createElement('div');
                        item.className = `session-request-item ${req.sessionType.toLowerCase()}`;
                        item.id = `request-${req.id}`;
                        
                        const actionsHTML = `
                            <button class="confirm-btn" data-id="${req.id}">Confirm</button>
                            <button class="reschedule-btn" data-id="${req.id}">Reschedule</button>
                        `;

                        item.innerHTML = `
                            <div><strong>User ID:</strong> <span>${req.studentId}</span></div>
                            <div><strong>Date:</strong> <span>${req.sessionDate}</span></div>
                            <div><strong>Time:</strong> <span>${req.sessionTime}</span></div>
                            <div><strong>Type:</strong> <span>${req.sessionType}</span></div>
                            <div class="request-actions">${actionsHTML}</div>
                        `;
                        requestsListContainer.appendChild(item);
                    });
                })
                .catch(err => {
                    console.error("Failed to fetch appointments", err);
                    requestsListContainer.innerHTML = '<p>Error loading requests. Please refresh.</p>';
                });
        }

        function openModal(action, requestId) {
            currentRequest = currentAppointments.find(r => r.id == requestId); // 'sampleRequests' ko 'currentAppointments' se badla
            if (!currentRequest) return;
if (action === 'confirm') {
                modalTitle.textContent = `Confirm Session with User ${currentRequest.studentId}`;
                let linkHTML = currentRequest.sessionType === 'Virtual' ? `<p>A secure meeting link will be generated and sent:</p><p class="simulated-link">https://meet.service.com/a9k2-n5b4-p8q1</p>` : `<p>The meeting will be at the Student Wellness Center, Block A, Room 102.</p>`;
                modalBody.innerHTML = `
                    <p>You are about to confirm the following session:</p>
                    <p><strong>Date:</strong> ${currentRequest.sessionDate}</p>
                    <p><strong>Time:</strong> ${currentRequest.sessionTime}</p>
                    ${linkHTML}
                `;
                modalConfirmBtn.textContent = 'Send Confirmation';
                
               
                modalConfirmBtn.onclick = () => {
                   
                    fetch(`http://localhost:8082/api/v1/appointment/confirm/${currentRequest.id}`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        }
                    })
                    .then(response => {
                        if (!response.ok) {
                            throw new Error('Failed to confirm appointment');
                        }
                         return response.json();
                    })
                    .then(data => {
                        alert(`Confirmation for session with User ${data.studentId} has been sent.`);
                        closeModal();
                        renderRequests(); // List ko refresh karega
                    })
                    .catch(error => {
                        console.error('Confirm Error:', error);
                        alert(error.message);
                    });
                };
            
            
           } else if (action === 'reschedule') {
                modalTitle.textContent = `Reschedule Session with User ${currentRequest.studentId}`;
                modalBody.innerHTML = `
                    <p>Propose a new date and time for this session. The student will be notified.</p>
                    <div class="reschedule-inputs">
                        <label for="new-date">New Date:</label>
                        <input type="date" id="new-date">
                        <label for="new-time">New Time:</label>
                        <input type="time" id="new-time">
                    </div>
                `;
                modalConfirmBtn.textContent = 'Send Reschedule Request';
                
                // --- YEH NAYA CODE HAI ---
                modalConfirmBtn.onclick = () => {
                    const newDate = document.getElementById('new-date').value;
                    const newTime = document.getElementById('new-time').value;
                    if (!newDate || !newTime) {
                        alert('Please select a new date and time.');
                        return;
                    }

                    // Backend ko call karke status update kar rahe hain
                    fetch(`http://localhost:8082/api/v1/appointment/reschedule/${currentRequest.id}`, {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                       }
                    })
                    .then(response => {
                        if (!response.ok) {
                            throw new Error('Failed to reschedule appointment');
                        }
                        return response.json();
                    })
                    .then(data => {
                        alert(`Reschedule request for User ${data.studentId} has been sent.`);
                        closeModal();
                        renderRequests(); // List ko refresh karega
NB                 })
                    .catch(error => {
                        console.error('Reschedule Error:', error);
                        alert(error.message);
                    });
                };
            }
            actionModal.classList.add('visible');
        }

        function closeModal() {
            actionModal.classList.remove('visible');
        }

        requestsListContainer.addEventListener('click', (e) => {
            const requestId = e.target.dataset.id;
            if (!requestId) return;

            if (e.target.matches('.confirm-btn')) {
                openModal('confirm', requestId);
            } else if (e.target.matches('.reschedule-btn')) {
                openModal('reschedule', requestId);
            }
        });

        closeModalBtn.addEventListener('click', closeModal);
        renderRequests(); // Initial load
    }

        function openModal(action, requestId) {
            currentRequest = sampleRequests.find(r => r.id == requestId);
            if (!currentRequest) return;

            if (action === 'confirm') {
                modalTitle.textContent = `Confirm Session with ${currentRequest.user}`;
                let linkHTML = currentRequest.type === 'Virtual' ? `<p>A secure meeting link will be generated and sent:</p><p class="simulated-link">https://meet.service.com/a9k2-n5b4-p8q1</p>` : `<p>The meeting will be at the Student Wellness Center, Block A, Room 102.</p>`;
                modalBody.innerHTML = `
                    <p>You are about to confirm the following session:</p>
                    <p><strong>Date:</strong> ${currentRequest.date}</p>
                    <p><strong>Time:</strong> ${currentRequest.time}</p>
                    ${linkHTML}
                `;
                modalConfirmBtn.textContent = 'Send Confirmation';
                modalConfirmBtn.onclick = () => {
                    currentRequest.status = 'confirmed';
                    alert(`Confirmation for session with ${currentRequest.user} has been sent.`);
                    closeModal();
                    renderRequests();
                };
            } else if (action === 'reschedule') {
                modalTitle.textContent = `Reschedule Session with ${currentRequest.user}`;
                modalBody.innerHTML = `
                    <p>Propose a new date and time for this session. The student will be notified.</p>
                    <div class="reschedule-inputs">
                        <label for="new-date">New Date:</label>
                        <input type="date" id="new-date">
                        <label for="new-time">New Time:</label>
                        <input type="time" id="new-time">
                    </div>
                `;
                modalConfirmBtn.textContent = 'Send Reschedule Request';
                modalConfirmBtn.onclick = () => {
                    const newDate = document.getElementById('new-date').value;
                    const newTime = document.getElementById('new-time').value;
                    if (!newDate || !newTime) {
                        alert('Please select a new date and time.');
                        return;
                    }
                    currentRequest.status = 'rescheduled';
                    alert(`Reschedule request for ${currentRequest.user} has been sent.`);
                    closeModal();
                    renderRequests();
                };
            }
            actionModal.classList.add('visible');
        }

        function closeModal() {
            actionModal.classList.remove('visible');
        }

        requestsListContainer.addEventListener('click', (e) => {
            const requestId = e.target.dataset.id;
             if (!requestId) return;

            if (e.target.matches('.confirm-btn')) {
                openModal('confirm', requestId);
            } else if (e.target.matches('.reschedule-btn')) {
                openModal('reschedule', requestId);
            }
        });

        closeModalBtn.addEventListener('click', closeModal);
        renderRequests();
    }

    // --- ACTIVITIES PAGE LOGIC ---
    const activityGrid = document.getElementById('activity-grid');
    if (activityGrid) {
        const moodData = {
            'Happy': { heading: "Keep the Good Vibes Going!", subheading: "Let's cherish and enhance your positive mood with these activities.", activities: [ { id: 'activity-writing', icon: '✍️', title: 'Gratitude Journal', description: 'Write down three things you are grateful for today.', buttonText: 'Start Writing', url: 'https://penzu.com/', style: 'style-1' }, { id: 'activity-music', icon: '🎧', title: 'Mood Booster Playlist', description: 'Listen to some uplifting music to brighten your day even more.', buttonText: 'Play Music', url: 'https://open.spotify.com/', style: 'style-2' }, { id: 'activity-walk', icon: '🚶‍♂️', title: 'Mindful Walk', description: 'Step outside for a short walk. Pay attention to the sights and sounds.', buttonText: 'Let\'s Go', url: 'https://www.youtube.com/watch?v=inpok4MKVLM', style: 'style-3' }, { id: 'activity-kindness', icon: '😊', title: 'Share a Compliment', description: 'Make someone else\'s day! Send a kind message to a friend.', buttonText: 'Share Kindness', url: 'https://web.whatsapp.com/', style: 'style-4' } ] },
            'Sad': { heading: "It's Okay to Feel This Way", subheading: "Here are some gentle activities that can offer comfort and support.", activities: [ { id: 'activity-breathing', icon: '🌬️', title: 'Deep Breathing', description: 'Follow a guided exercise to calm your mind and body.', buttonText: 'Breathe', url: 'https://www.youtube.com/watch?v=_I7g_T0g_v8', style: 'style-2' }, { id: 'activity-journal', icon: '📓', title: 'Expressive Writing', description: 'Write down whatever is on your mind without judgment. Let it all out.', buttonText: 'Start Writing', url: 'https://penzu.com/', style: 'style-1' }, { id: 'activity-comfort', icon: '☕', title: 'Comforting Music', description: 'Listen to a playlist of soft, calming music or sounds.', buttonText: 'Listen', url: 'https://www.youtube.com/watch?v=1t_-_D-27gI', style: 'style-3' }, { id: 'activity-reachout', icon: '💬', title: 'Reach Out', description: 'It can help to talk. Consider messaging a trusted friend or family member.', buttonText: 'Connect', url: 'https://web.whatsapp.com/', style: 'style-4' } ] },
            'Anxious': { heading: "Let's Find Your Calm", subheading: "When feeling anxious, grounding yourself can help. Try these activities.", activities: [ { id: 'activity-grounding', icon: '🌱', title: '5-4-3-2-1 Technique', description: 'Name 5 things you see, 4 you feel, 3 you hear, 2 you smell, and 1 you taste.', buttonText: 'Get Grounded', url: 'https://www.youtube.com/watch?v=30VMIEmA114', style: 'style-3' }, { id: 'activity-meditation', icon: '🧘', title: 'Guided Meditation', description: 'Follow a short, guided meditation to ease feelings of anxiety.', buttonText: 'Meditate', url: 'https://www.youtube.com/watch?v=O-6f5wQXSu8', style: 'style-2' }, { id: 'activity-braindump', icon: '🗑️', title: 'Brain Dump', description: 'Write down all your worries on a piece of paper to get them out of your head.', buttonText: 'Write it Down', url: 'https://penzu.com/', style: 'style-1' }, { id: 'activity-stretch', icon: '🤸', title: 'Gentle Stretching', description: 'Release physical tension with some slow, gentle stretches.', buttonText: 'Stretch', url: 'https://www.youtube.com/watch?v=Vp__2w02p6k', style: 'style-4' } ] },
            'Calm': { heading: "Embrace the Serenity", subheading: "You're in a peaceful state. Here are some activities to help you stay mindful.", activities: [ { id: 'activity-observe', icon: '🏞️', title: 'Mindful Observation', description: 'Look out a window and notice 5 things you haven\'t seen before.', buttonText: 'Observe', url: '#', style: 'style-3' }, { id: 'activity-planning', icon: '📝', title: 'Plan Your Day', description: 'Gently plan your next few hours or tomorrow to maintain clarity.', buttonText: 'Plan', url: '#', style: 'style-1' }, { id: 'activity-reading', icon: '📖', title: 'Read a Chapter', description: 'Immerse yourself in a book for a short while.', buttonText: 'Read', url: '#', style: 'style-2' }, { id: 'activity-hydrate', icon: '💧', title: 'Mindful Sip', description: 'Slowly sip a glass of water or tea, focusing on the sensation.', buttonText: 'Sip', url: '#', style: 'style-4' } ] },
            'Okay': { heading: "A Moment for a Check-in", subheading: "Feeling neutral is a great time for self-care. Let's try one of these.", activities: [ { id: 'activity-tidy', icon: '🧹', title: '5-Minute Tidy', description: 'Organize one small area around you, like your desk.', buttonText: 'Tidy Up', url: '#', style: 'style-1' }, { id: 'activity-playlist', icon: '🎶', title: 'Curate a Playlist', description: 'Create a new music playlist for a future mood or occasion.', buttonText: 'Create', url: 'https://open.spotify.com/', style: 'style-2' }, { id: 'activity-doodle', icon: '🎨', title: 'Doodle Freely', description: 'Grab a pen and paper and just let your hand draw whatever it wants.', buttonText: 'Doodle', url: '#', style: 'style-4' }, { id: 'activity-posture', icon: '🧍', title: 'Posture Check', description: 'Take a moment to sit or stand up straight and take a deep breath.', buttonText: 'Check-in', url: '#', style: 'style-3' } ] }
        };
        const params = new URLSearchParams(window.location.search);
        const mood = params.get('mood') || 'Happy';
        const data = moodData[mood];
        document.getElementById('mood-heading').textContent = data.heading;
        document.getElementById('mood-subtitle').textContent = data.subheading;
        activityGrid.innerHTML = ''; 
        data.activities.forEach(activity => { const cardHTML = `<div class="activity-card ${activity.style}"><div class="card-icon">${activity.icon}</div><h3>${activity.title}</h3><p>${activity.description}</p><button class="card-button" id="${activity.id}" data-url="${activity.url}">${activity.buttonText}</button></div>`; activityGrid.innerHTML += cardHTML; });
        const activityButtons = document.querySelectorAll('.card-button');
        const resetAllButton = document.getElementById('reset-activities-button');
        const feedbackModal = document.getElementById('feedback-modal');
        const closeModalButton = document.getElementById('close-modal-button');
        const submitFeedbackButton = document.getElementById('submit-feedback-button');
        const ratingEmojis = document.querySelectorAll('.rating-emoji');
        let currentActivityId = null;
        let selectedRating = 0;
        const updateButtonsFromStorage = () => { activityButtons.forEach(button => { const activityState = localStorage.getItem(button.id); if (activityState === 'started') { button.classList.add('started'); button.textContent = "Hey come soon, I'm here!"; } else if (activityState === 'completed') { button.classList.add('completed'); button.textContent = '✅ Do it again?'; } }); };
        activityGrid.addEventListener('click', (event) => { if (event.target.classList.contains('card-button')) { const button = event.target; const activityId = button.id; const activityState = localStorage.getItem(activityId); if (!activityState || activityState === 'completed') { const url = button.getAttribute('data-url'); if (url && url !== '#') window.open(url, '_blank'); button.className = 'card-button started'; button.textContent = "Hey come soon, I'm here!"; localStorage.setItem(activityId, 'started'); } else if (activityState === 'started') { currentActivityId = activityId; feedbackModal.classList.add('visible'); } } });
        resetAllButton.addEventListener('click', () => { if (confirm("Are you sure you want to reset all activities?")) { data.activities.forEach(activity => { localStorage.removeItem(activity.id); }); location.reload(); } });
        const closeModal = () => { feedbackModal.classList.remove('visible'); ratingEmojis.forEach(e => e.classList.remove('selected')); selectedRating = 0; };
        closeModalButton.addEventListener('click', closeModal);
        ratingEmojis.forEach(emoji => { emoji.addEventListener('click', () => { ratingEmojis.forEach(e => e.classList.remove('selected')); emoji.classList.add('selected'); selectedRating = emoji.dataset.rating; }); });
        submitFeedbackButton.addEventListener('click', () => { if (selectedRating === 0) { alert("Please select a rating before submitting."); return; } localStorage.setItem(currentActivityId, 'completed'); const button = document.getElementById(currentActivityId); button.className = 'card-button completed'; button.textContent = '✅ Do it again?'; closeModal(); });
        updateButtonsFromStorage();
    }

    // --- QUIZ PAGE LOGIC ---
    const quizBox = document.getElementById('quiz-box');
    if (quizBox) {
        const progressBar = document.getElementById('progress-bar');
        const questionText = document.getElementById('question-text');
        const answerOptionsContainer = document.getElementById('answer-options');
        const resultsBox = document.getElementById('results-box');
        const questions = [
            { question: "Over the last week, how have you been feeling about your energy levels?", answers: [{ text: "Full of energy, ready for anything!", score: 3 }, { text: "Pretty average, some ups and downs.", score: 2 }, { text: "Quite low and drained.", score: 1 }] },
            { question: "How have you been enjoying your usual hobbies and activities?", answers: [{ text: "I've been loving them more than ever.", score: 3 }, { text: "They've been okay, but not amazing.", score: 2 }, { text: "I haven't been very interested in them.", score: 1 }] },
            { question: "Thinking about the near future, how do you feel?", answers: [{ text: "Optimistic and excited.", score: 3 }, { text: "Neutral, just taking it day by day.", score: 2 }, { text: "A bit worried or pessimistic.", score: 1 }] },
            { question: "How connected have you felt to friends or family recently?", answers: [{ text: "Very connected and supported.", score: 3 }, { text: "Somewhat connected.", score: 2 }, { text: "A little distant or isolated.", score: 1 }] }
        ];
        let currentQuestionIndex = 0;
        let totalScore = 0;
        function loadQuestion() {
            document.getElementById('quiz-main').style.opacity = '0';
            setTimeout(() => {
                const currentQuestion = questions[currentQuestionIndex];
                questionText.textContent = currentQuestion.question;
                answerOptionsContainer.innerHTML = '';
                currentQuestion.answers.forEach(answer => {
                    const button = document.createElement('button');
                    button.textContent = answer.text;
                    button.classList.add('answer-btn');
                    button.onclick = () => selectAnswer(answer.score);
                    answerOptionsContainer.appendChild(button);
                });
                document.getElementById('quiz-main').style.opacity = '1';
            }, 400);
        }
        function selectAnswer(score) {
            totalScore += score;
            currentQuestionIndex++;
            document.querySelectorAll('.answer-btn').forEach(btn => btn.disabled = true);
            const progress = (currentQuestionIndex / questions.length) * 100;
            progressBar.style.width = `${progress}%`;
            if (currentQuestionIndex < questions.length) {
                loadQuestion();
            } else {
                showResults();
            }
        }
        function showResults() {
            quizBox.style.display = 'none';
            resultsBox.style.display = 'block';
            let mood, icon, heading, subheading;
            if (totalScore >= 10) {
                mood = 'Happy'; icon = '😄'; heading = "Feeling Bright!"; subheading = "It seems like you're in a positive space. Let's keep that great energy going!";
            } else if (totalScore >= 7) {
                mood = 'Okay'; icon = '🙂'; heading = "Feeling Steady"; subheading = "Things seem to be on an even keel. Here are some activities for a gentle self-check-in.";
            } else {
                mood = 'Sad'; icon = '😔'; heading = "Feeling a Bit Low"; subheading = "It's perfectly okay to feel this way. Here are some gentle and comforting activities you could try.";
            }
            document.getElementById('results-icon').textContent = icon;
            document.getElementById('results-heading').textContent = heading;
            document.getElementById('results-subheading').textContent = subheading;
            document.getElementById('results-button').href = `activities.html?mood=${mood}`;
        }
        loadQuestion();
    }

    // --- CHATBOT PAGE LOGIC ---
    const chatWindow = document.querySelector('.chat-window');
    if (chatWindow) {
        const chatMessages = document.getElementById('chat-messages');
        const chatForm = document.getElementById('chat-form');
        const userInput = document.getElementById('user-input');
        const selfHarmKeywords = ['kill myself', 'suicide', 'end my life', 'hurt myself', 'want to die', 'no reason to live', 'self harm'];
        function appendMessage(sender, text) { const messageBubble = document.createElement('div'); messageBubble.classList.add('message-bubble', `${sender}-message`); messageBubble.textContent = text; chatMessages.appendChild(messageBubble); chatMessages.scrollTop = chatMessages.scrollHeight; }
        function generateBotResponse(text) {
            const lowerCaseText = text.toLowerCase();
            if (selfHarmKeywords.some(keyword => lowerCaseText.includes(keyword))) { appendMessage('bot', "It sounds like you are going through a very difficult time. It's important to talk to someone who can help right away."); setTimeout(() => appendMessage('bot', "I am connecting you to a page where you can book a session with a professional. Please hold on."), 1500); setTimeout(() => window.location.href = 'booking.html', 4000); return; }
            let response = "I'm not sure I understand, but I'm here to listen. Could you tell me more in a different way?";
            if (lowerCaseText.includes('hello') || lowerCaseText.includes('hi')) response = "Hello there! I'm MitraBot. How are you feeling today?";
            else if (lowerCaseText.includes('sad') || lowerCaseText.includes('depressed')) response = "I'm sorry to hear you're feeling sad. It's okay to feel this way. Sometimes talking or writing about it can help.";
            else if (lowerCaseText.includes('anxious') || lowerCaseText.includes('worried') || lowerCaseText.includes('stress')) response = "It sounds like a lot is on your mind. Remember to take deep breaths. Focusing on your breathing for just a minute can make a big difference.";
            else if (lowerCaseText.includes('lonely')) response = "Feeling lonely can be really tough. Please know that you're not alone in feeling this way. I'm here to chat with you.";
            else if (lowerCaseText.includes('exam') || lowerCaseText.includes('study')) response = "Exam stress is very common. Make sure you're taking short breaks to rest your mind. You've got this!";
            else if (lowerCaseText.includes('thank you') || lowerCaseText.includes('thanks')) response = "You're very welcome! I'm always here if you need to talk.";
            setTimeout(() => appendMessage('bot', response), 1000);
        }
        chatForm.addEventListener('submit', (event) => { event.preventDefault(); const userText = userInput.value.trim(); if (userText) { appendMessage('user', userText); userInput.value = ''; generateBotResponse(userText); } });
        setTimeout(() => appendMessage('bot', "Hi! I'm MitraBot, your anonymous friend. You can share anything that's on your mind. How can I help you today?"), 1000);
    }

    // --- BOOKING PAGE LOGIC ---
    const bookingContainer = document.querySelector('.booking-container');
    if (bookingContainer) {
        const steps = document.querySelectorAll('.booking-step');
        const choiceVirtual = document.getElementById('choice-virtual');
        const choiceInPerson = document.getElementById('choice-in-person');
        const calendarDays = document.getElementById('calendar-days');
        const monthYearEl = document.getElementById('month-year');
        const prevMonthBtn = document.getElementById('prev-month');
        const nextMonthBtn = document.getElementById('next-month');
        const timeSlotsContainer = document.getElementById('time-slots');
        const proceedBtn = document.getElementById('proceed-to-confirm');
        const bookingSummary = document.getElementById('booking-summary');
        const confirmForm = document.getElementById('confirm-form');
        const successMessage = document.getElementById('success-message');
        const datetimeHeading = document.getElementById('datetime-heading');
        let currentDate = new Date();
        let selectedSessionType = '';
        let selectedDate = null;
        let selectedTime = '';
        const timeSlots = ["10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM", "04:00 PM"];
        const showStep = (stepId) => { steps.forEach(step => step.classList.remove('active')); const nextStep = document.getElementById(stepId); if (nextStep) { nextStep.classList.add('active'); } };
        const generateCalendar = (date) => { calendarDays.innerHTML = ''; const month = date.getMonth(); const year = date.getFullYear(); monthYearEl.textContent = `${date.toLocaleString('default', { month: 'long' })} ${year}`; const firstDay = new Date(year, month, 1).getDay(); const daysInMonth = new Date(year, month + 1, 0).getDate(); const today = new Date(); for (let i = 0; i < firstDay; i++) { calendarDays.innerHTML += `<div class="other-month"></div>`; } for (let i = 1; i <= daysInMonth; i++) { const dayEl = document.createElement('div'); const loopDate = new Date(year, month, i); if (loopDate < today.setHours(0,0,0,0)) { dayEl.classList.add('disabled'); } if (loopDate.toDateString() === today.toDateString()) { dayEl.classList.add('today'); } dayEl.textContent = i; calendarDays.appendChild(dayEl); } };
        const updateProceedButton = () => { proceedBtn.disabled = !(selectedDate && selectedTime); };
        choiceVirtual.addEventListener('click', () => { selectedSessionType = 'Virtual'; datetimeHeading.textContent = 'Select a Date & Time for your Virtual Session'; showStep('step2-datetime'); });
        choiceInPerson.addEventListener('click', () => { selectedSessionType = 'In-Person'; datetimeHeading.textContent = 'Select a Date & Time for your In-Person Session'; showStep('step2-datetime'); });
        prevMonthBtn.addEventListener('click', () => { currentDate.setMonth(currentDate.getMonth() - 1); generateCalendar(currentDate); });
        nextMonthBtn.addEventListener('click', () => { currentDate.setMonth(currentDate.getMonth() + 1); generateCalendar(currentDate); });
        calendarDays.addEventListener('click', (e) => { if (e.target.textContent && !e.target.classList.contains('disabled') && !e.target.classList.contains('other-month')) { const date = parseInt(e.target.textContent); selectedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), date); document.querySelectorAll('.calendar-days div').forEach(d => d.classList.remove('selected')); e.target.classList.add('selected'); timeSlotsContainer.innerHTML = ''; timeSlots.forEach(time => { const timeBtn = document.createElement('button'); timeBtn.className = 'time-slot-btn'; timeBtn.textContent = time; timeBtn.onclick = () => { selectedTime = time; document.querySelectorAll('.time-slot-btn').forEach(b => b.classList.remove('selected')); timeBtn.classList.add('selected'); updateProceedButton(); }; timeSlotsContainer.appendChild(timeBtn); }); updateProceedButton(); } });
        proceedBtn.addEventListener('click', () => { let summaryHTML = `<p><strong>Session Type:</strong> <span>${selectedSessionType}</span></p><p><strong>Date:</strong> <span>${selectedDate.toDateString()}</span></p><p><strong>Time:</strong> <span>${selectedTime}</span></p>`; if (selectedSessionType === 'In-Person') { summaryHTML += `<hr style="margin: 15px 0;"><p><strong>Counsellor:</strong> <span>Dr. Anjali Sharma</span></p><p><strong>Contact:</strong> <span>(0734) 255-1234</span></p><p><strong>Venue:</strong> <span>Student Wellness Center, Block A, Room 102</span></p>`; } bookingSummary.innerHTML = summaryHTML; showStep('step3-confirm'); });
        confirmForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Yeh data hum backend ko bhejenge
            const appointmentData = {
                // Abhi ke liye studentId aur counsellorId hardcode kar rahe hain
                // Asli app mein yeh login se aayega
                studentId: 1, 
                counsellorId: 1, 
                
                sessionType: selectedSessionType,
                sessionDate: selectedDate.toISOString().split('T')[0], // Format: YYYY-MM-DD
                sessionTime: selectedTime.split(' ')[0] + ":00", // Format: HH:MM:SS (jaise "10:00:00")
                status: "Pending"
            };

            // Backend API ko call kar rahe hain (Port 8081 par)
            fetch('http://localhost:8082/api/v1/appointment/book', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(appointmentData)
            })
            .then(function(response) {
                if (response.ok) {
                    return response.json();
                } else {
                    throw new Error('Booking failed! Please try again.');
                }
            })
            .then(function(savedAppointment) {
                // Booking successful, ab success page dikhayenge
                const email = document.getElementById('user-email').value;
                if (selectedSessionType === 'Virtual') {
                    successMessage.textContent = `A confirmation and a secure meeting link for your session has been sent to ${email}.`;
                } else {
                    successMessage.textContent = `A confirmation ticket for your in-person session has been sent to ${email}.`;
                }
                showStep('step4-success');
            })
            .catch(function(error) {
                console.error('Booking Error:', error);
                alert(error.message);
            });
        });
        showStep('step1-choice');
    }

    // --- LOGOUT LOGIC ---
    const logoutButton = document.getElementById('logout-button');
    if (logoutButton) {
        logoutButton.addEventListener('click', (event) => {
            event.preventDefault();
            localStorage.removeItem('userNickname');
            const activityKeys = [ 'activity-writing', 'activity-music', 'activity-walk', 'activity-kindness', 'activity-breathing', 'activity-journal', 'activity-comfort', 'activity-reachout', 'activity-grounding', 'activity-meditation', 'activity-braindump', 'activity-stretch', 'activity-observe', 'activity-planning', 'activity-reading', 'activity-hydrate', 'activity-tidy', 'activity-playlist', 'activity-doodle', 'activity-posture' ];
            activityKeys.forEach(key => { localStorage.removeItem(key); });
            window.location.href = 'index.html';
      });
    }
});
