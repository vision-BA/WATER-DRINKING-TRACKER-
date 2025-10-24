// Sign-in logic for index.html
document.addEventListener('DOMContentLoaded', function() {
	const signInBtn = document.getElementById('SignIn');
	if (signInBtn) {
		signInBtn.addEventListener('click', function() {
			const username = document.getElementById('UserName').value.trim();
			const password = document.getElementById('password').value;
			const passwordHint = document.getElementById('passwordHint');
			let error = '';
			//password and username validation codes
			try {
				if (!username || !password) {
					error = 'Please fill in all fields.';
					throw new Error(error);
				}
				// Password strength check
				const strongRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,}$/;
				if (!strongRegex.test(password)) {
					error = 'Password is not strong enough.';
					throw new Error(error);
				}
				// Store username for main.html
				localStorage.setItem('username', username);
				window.location.href = 'main.html';
				//messages to handle error if occured
			} catch (e) {
				if (passwordHint) {
					passwordHint.textContent = error || 'Error occurred. Please try again.';
					passwordHint.style.color = 'red';
				}
			} finally {
				// Optionally, reset password field
				document.getElementById('password').value = '';
			}
		});
	}

	// Welcome message logic for main.html
	const userNameHeader = document.getElementById('UserName');
	if (userNameHeader) {
			const username = localStorage.getItem('username');
			if (username) {
					userNameHeader.textContent = `Welcome, ${username}!`;
			} else {
					userNameHeader.textContent = 'Welcome!';
			}
	}

	// Water goal tracking logic for main.html
	const unitType = document.getElementById('unitType');
	const goalPerDayInput = document.getElementById('GoalPerDay');
	const addGoalBtn = document.getElementById('addGoal');
	const progressBar = document.getElementById('progressBar');
	const progressText = document.getElementById('progressText');
	const goalPopup = document.getElementById('goalPopup');

	let goalPerDay = 0;
	let currentProgress = 0;
	let selectedUnit = 'litre';

	if (unitType) {
		unitType.addEventListener('change', function() {
			selectedUnit = unitType.value;
		});
	}

	if (addGoalBtn) {
		addGoalBtn.addEventListener('click', function() {
			// Only set goalPerDay if input is valid and not already set
			if (goalPerDay === 0) {
				const val = parseInt(goalPerDayInput.value);
				if (!val || val < 3 || val > 10) {
					alert('Please enter a valid goal per day (between 3 and 10).');
					return;
				}
				goalPerDay = val;
				currentProgress = 0;
				updateProgressBar();
				return;
			}
			// Track drinking a unit
			if (currentProgress < goalPerDay) {
				currentProgress++;
				updateProgressBar();
				if (currentProgress === goalPerDay) {
					showPopup();
				}
			}
		});
	}
//tracking the increase of bar when user clicks 
	function updateProgressBar() {
		if (progressBar && progressText) {
			const percent = Math.round((currentProgress / goalPerDay) * 100);
			progressBar.style.width = percent + '%';
			progressText.textContent = `${currentProgress} / ${goalPerDay} ${selectedUnit}${goalPerDay > 1 ? 's' : ''} (${percent}%)`;
		}
	}

	function showPopup() {
		if (goalPopup) {
			goalPopup.style.display = 'block';
			setTimeout(() => {
				goalPopup.style.display = 'none';
			}, 3500);
		}
	}
	});
  

  

