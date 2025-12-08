class Auth {
	constructor() {
		this.currentUser = null;
		this.init();
	}

	init() {
		this.loadUser();
		this.setupEventListeners();
	}

	loadUser() {
		const savedUser = localStorage.getItem("skillSwitchUser");
		if (savedUser) {
			try {
				this.currentUser = JSON.parse(savedUser);
				this.updateUI();
			} catch (e) {
				localStorage.removeItem("skillSwitchUser");
			}
		}
	}

	saveUser() {
		if (this.currentUser) {
			localStorage.setItem(
				"skillSwitchUser",
				JSON.stringify(this.currentUser)
			);
		} else {
			localStorage.removeItem("skillSwitchUser");
		}
	}

	async register(email, password, name) {
		try {
			await new Promise((resolve) => setTimeout(resolve, 1000));

			const userId =
				"user_" + Date.now() + Math.random().toString(36).substr(2, 9);

			this.currentUser = {
				id: userId,
				email,
				name,
				avatar: this.generateInitials(name),
				rating: 0,
				exchanges: 0,
				skills: ["HTML/CSS", "JavaScript", "React"],
				createdAt: new Date().toISOString(),
			};

			this.saveUser();
			this.updateUI();

			return {
				success: true,
				message: "Регистрация успешна!",
			};
		} catch (error) {
			return {
				success: false,
				message: "Ошибка регистрации: " + error.message,
			};
		}
	}

	async login(email, password) {
		try {
			await new Promise((resolve) => setTimeout(resolve, 1000));

			const savedUser = localStorage.getItem("skillSwitchUser");
			if (savedUser) {
				const user = JSON.parse(savedUser);
				if (user.email === email) {
					this.currentUser = user;
					this.saveUser();
					this.updateUI();

					return {
						success: true,
						message: "Вход успешен!",
					};
				}
			}

			this.currentUser = {
				id: "user_test_" + Date.now(),
				email,
				name: "Иван Иванов",
				avatar: "ИИ",
				rating: 4.8,
				exchanges: 15,
				skills: [
					"HTML/CSS",
					"JavaScript",
					"React",
					"UI/UX дизайн",
					"Верстка",
				],
				createdAt: new Date().toISOString(),
			};

			this.saveUser();
			this.updateUI();

			return {
				success: true,
				message: "Вход успешен!",
			};
		} catch (error) {
			return {
				success: false,
				message: "Ошибка входа: " + error.message,
			};
		}
	}

	logout() {
		this.currentUser = null;
		this.saveUser();
		this.updateUI();
		switchPage("home");
		showNotification("Вы успешно вышли из системы", "success");
	}

	generateInitials(name) {
		if (!name) return "?";
		return name
			.split(" ")
			.map((word) => word.charAt(0).toUpperCase())
			.slice(0, 2)
			.join("");
	}

	updateUI() {
		const userAvatar = document.getElementById("user-avatar");
		const userName = document.getElementById("user-name");
		const userExchanges = document.getElementById("user-exchanges");
		const profileAvatar = document.getElementById("profile-avatar");
		const profileName = document.getElementById("profile-name");
		const profileRating = document.getElementById("profile-rating");
		const profileTitle = document.getElementById("profile-title");
		const totalExchanges = document.getElementById("total-exchanges");
		const completedExchanges = document.getElementById(
			"completed-exchanges"
		);
		const activeExchanges = document.getElementById("active-exchanges");
		const userProfile = document.getElementById("user-profile");

		if (this.currentUser) {
			userAvatar.textContent = this.currentUser.avatar || "?";
			userName.textContent = this.currentUser.name || "Пользователь";
			userExchanges.textContent = this.currentUser.exchanges
				? `${this.currentUser.exchanges} обменов`
				: "Нет обменов";

			userExchanges.style.cursor = "default";
			userExchanges.style.color = "var(--text-light)";

			if (userProfile) {
				userProfile.style.cursor = "pointer";
				userProfile.onclick = () => switchPage("profile");
			}

			profileAvatar.textContent = this.currentUser.avatar || "?";
			profileName.textContent = this.currentUser.name || "Пользователь";
			profileRating.textContent =
				this.currentUser.rating?.toFixed(1) || "0.0";
			profileTitle.textContent =
				this.currentUser.skills?.join(", ") || "Не указано";
			totalExchanges.textContent = this.currentUser.exchanges || "0";
			completedExchanges.textContent = Math.floor(
				(this.currentUser.exchanges || 0) * 0.8
			);
			activeExchanges.textContent = Math.floor(
				(this.currentUser.exchanges || 0) * 0.2
			);
		} else {
			userAvatar.textContent = "?";
			userName.textContent = "Гость";
			userExchanges.textContent = "Войдите в аккаунт";

			userExchanges.style.cursor = "pointer";
			userExchanges.style.color = "var(--primary)";
			userExchanges.onclick = showAuthModal;

			if (userProfile) {
				userProfile.style.cursor = "pointer";
				userProfile.onclick = showAuthModal;
			}

			profileAvatar.textContent = "?";
			profileName.textContent = "Гость";
			profileRating.textContent = "0.0";
			profileTitle.textContent = "Не указано";
			totalExchanges.textContent = "0";
			completedExchanges.textContent = "0";
			activeExchanges.textContent = "0";
		}

		this.updateSkills();
	}

	updateSkills() {
		const skillsList = document.getElementById("skills-list");
		if (!skillsList) return;

		if (this.currentUser?.skills?.length > 0) {
			skillsList.innerHTML = this.currentUser.skills
				.map((skill) => `<span class="skill-tag">${skill}</span>`)
				.join("");
		} else {
			skillsList.innerHTML = `
				<span class="skill-tag">HTML/CSS</span>
				<span class="skill-tag">JavaScript</span>
				<span class="skill-tag">React</span>
			`;
		}
	}

	isAuthenticated() {
		return this.currentUser !== null;
	}

	getUser() {
		return this.currentUser;
	}

	setupEventListeners() {
		const loginForm = document.getElementById("login-form");
		if (loginForm) {
			loginForm.addEventListener("submit", async (e) => {
				e.preventDefault();

				const email = document.getElementById("login-email").value;
				const password =
					document.getElementById("login-password").value;

				if (!email || !password) {
					showNotification("Заполните все поля", "error");
					return;
				}

				const submitBtn = loginForm.querySelector(
					'button[type="submit"]'
				);
				const originalText = submitBtn.textContent;
				submitBtn.textContent = "Вход...";
				submitBtn.disabled = true;

				const result = await this.login(email, password);

				submitBtn.textContent = originalText;
				submitBtn.disabled = false;

				if (result.success) {
					hideAuthModal();
					showNotification(result.message, "success");
				} else {
					showNotification(result.message, "error");
				}
			});
		}

		const registerForm = document.getElementById("register-form");
		if (registerForm) {
			registerForm.addEventListener("submit", async (e) => {
				e.preventDefault();

				const name = document.getElementById("register-name").value;
				const email = document.getElementById("register-email").value;
				const password =
					document.getElementById("register-password").value;
				const passwordConfirm = document.getElementById(
					"register-password-confirm"
				).value;
				const terms = document.getElementById("register-terms").checked;

				if (!name || !email || !password || !passwordConfirm) {
					showNotification("Заполните все поля", "error");
					return;
				}

				if (password.length < 6) {
					showNotification(
						"Пароль должен содержать минимум 6 символов",
						"error"
					);
					return;
				}

				if (password !== passwordConfirm) {
					showNotification("Пароли не совпадают", "error");
					return;
				}

				if (!terms) {
					showNotification("Примите условия использования", "error");
					return;
				}

				const submitBtn = registerForm.querySelector(
					'button[type="submit"]'
				);
				const originalText = submitBtn.textContent;
				submitBtn.textContent = "Регистрация...";
				submitBtn.disabled = true;

				const result = await this.register(email, password, name);

				submitBtn.textContent = originalText;
				submitBtn.disabled = false;

				if (result.success) {
					hideAuthModal();
					showNotification(result.message, "success");
				} else {
					showNotification(result.message, "error");
				}
			});
		}

		const authTabs = document.querySelectorAll(".auth-tab");
		authTabs.forEach((tab) => {
			tab.addEventListener("click", () => {
				const tabName = tab.dataset.tab;

				authTabs.forEach((t) => t.classList.remove("active"));
				tab.classList.add("active");

				document.querySelectorAll(".auth-form").forEach((form) => {
					form.classList.remove("active");
				});
				document
					.getElementById(`${tabName}-form`)
					.classList.add("active");
			});
		});

		document.addEventListener("click", (e) => {
			if (e.target.closest(".logout-btn")) {
				e.preventDefault();
				this.logout();
			}
		});
	}
}

const auth = new Auth();

window.auth = auth;
window.showAuthModal = showAuthModal;
window.hideAuthModal = hideAuthModal;
window.logout = () => auth.logout();

function showAuthModal(tab = "login") {
	const modal = document.getElementById("auth-modal");
	if (!modal) return;

	const tabs = document.querySelectorAll(".auth-tab");
	tabs.forEach((t) => t.classList.remove("active"));
	const activeTab = document.querySelector(`.auth-tab[data-tab="${tab}"]`);
	if (activeTab) activeTab.classList.add("active");

	document.querySelectorAll(".auth-form").forEach((form) => {
		form.classList.remove("active");
	});
	document.getElementById(`${tab}-form`).classList.add("active");

	if (tab === "login") {
		document.getElementById("login-email").value = "test@example.com";
		document.getElementById("login-password").value = "password";
	} else {
		document.getElementById("register-name").value = "";
		document.getElementById("register-email").value = "";
		document.getElementById("register-password").value = "";
		document.getElementById("register-password-confirm").value = "";
		document.getElementById("register-terms").checked = false;
	}

	modal.style.display = "flex";
	document.body.style.overflow = "hidden";

	setTimeout(() => {
		const firstInput = modal.querySelector(".auth-form.active input");
		if (firstInput) firstInput.focus();
	}, 100);
}

function hideAuthModal() {
	const modal = document.getElementById("auth-modal");
	if (!modal) return;

	modal.style.display = "none";
	document.body.style.overflow = "";
}

document.addEventListener("DOMContentLoaded", () => {
	const closeBtn = document.getElementById("close-auth-modal");
	if (closeBtn) {
		closeBtn.addEventListener("click", hideAuthModal);
	}

	const modal = document.getElementById("auth-modal");
	if (modal) {
		modal.addEventListener("click", (e) => {
			if (e.target === modal) {
				hideAuthModal();
			}
		});
	}
});

function showNotification(message, type = "info") {
	const notification = document.createElement("div");
	notification.className = `notification notification-${type}`;
	notification.textContent = message;
	notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${
			type === "success"
				? "var(--success)"
				: type === "error"
				? "var(--error)"
				: type === "warning"
				? "var(--warning)"
				: "var(--primary)"
		};
        color: white;
        border-radius: var(--radius-sm);
        box-shadow: var(--shadow-strong);
        z-index: 3000;
        transform: translateX(120%);
        transition: transform 0.3s ease;
        max-width: 350px;
        word-wrap: break-word;
    `;

	document.body.appendChild(notification);

	setTimeout(() => {
		notification.style.transform = "translateX(0)";
	}, 10);

	setTimeout(() => {
		notification.style.transform = "translateX(120%)";
		setTimeout(() => {
			if (notification.parentNode) {
				notification.parentNode.removeChild(notification);
			}
		}, 300);
	}, 5000);
}

window.showNotification = showNotification;
