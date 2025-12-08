// Определяем мобильное устройство
const isMobile =
	/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
		navigator.userAgent
	);
const isTouchDevice = "ontouchstart" in window || navigator.maxTouchPoints > 0;

// Добавляем классы для тач-устройств
if (isTouchDevice) {
	document.body.classList.add("touch-device");
}

if (isMobile) {
	document.body.classList.add("mobile-device");
}

const mobileAuthBtn = document.getElementById("mobile-auth-btn");
if (mobileAuthBtn) {
	mobileAuthBtn.onclick = function () {
		switchPage("profile");
	};
}

// Управление виртуальной клавиатурой
let keyboardHeight = 0;
if (isMobile) {
	window.addEventListener("resize", () => {
		const viewportHeight = window.innerHeight;
		keyboardHeight = Math.max(
			0,
			document.documentElement.clientHeight - viewportHeight
		);

		// Корректируем позицию элементов при открытой клавиатуре
		if (keyboardHeight > 100) {
			document.body.classList.add("keyboard-open");
		} else {
			document.body.classList.remove("keyboard-open");
		}
	});
}

document.addEventListener("DOMContentLoaded", () => {
	initApp();
});

function initApp() {
	initTheme();
	initNavigation();
	initMobileMenu();
	initChat();
	loadInitialData();
	initUserProfile();
	initSkillsModal();

	// Оптимизация для мобильных
	if (isMobile) {
		optimizeForMobile();
	}
}

function optimizeForMobile() {
	// Предотвращаем масштабирование при фокусе на инпутах
	document.addEventListener("focusin", (e) => {
		if (e.target.matches("input, textarea, select")) {
			setTimeout(() => {
				e.target.scrollIntoView({
					behavior: "smooth",
					block: "center",
				});
			}, 300);
		}
	});

	// Оптимизация скролла
	document.addEventListener(
		"touchmove",
		(e) => {
			// Разрешаем скролл только в разрешенных контейнерах
			if (
				e.target.closest(".chat-messages") ||
				e.target.closest(".chat-list-items") ||
				e.target.closest(".popular-skills-list")
			) {
				return;
			}
		},
		{ passive: true }
	);

	// Улучшаем производительность на мобильных
	const observer = new PerformanceObserver((list) => {
		for (const entry of list.getEntries()) {
			if (entry.duration > 100) {
				console.log("Медленная операция:", entry.name, entry.duration);
			}
		}
	});

	observer.observe({ entryTypes: ["longtask"] });
}

function initTheme() {
	const themeToggle = document.getElementById("theme-toggle");
	const savedTheme = localStorage.getItem("skillSwitchTheme");

	// Проверяем системные настройки темы
	if (
		!savedTheme &&
		window.matchMedia &&
		window.matchMedia("(prefers-color-scheme: dark)").matches
	) {
		document.body.classList.add("dark-theme");
	} else if (savedTheme === "dark") {
		document.body.classList.add("dark-theme");
	}

	if (themeToggle) {
		themeToggle.addEventListener("click", toggleTheme);

		// Добавляем обработку свайпа для мобильных
		if (isTouchDevice) {
			let startX = 0;
			themeToggle.addEventListener("touchstart", (e) => {
				startX = e.touches[0].clientX;
			});

			themeToggle.addEventListener("touchend", (e) => {
				const endX = e.changedTouches[0].clientX;
				const diff = startX - endX;

				// Свайп влево или вправо переключает тему
				if (Math.abs(diff) > 50) {
					toggleTheme();
				}
			});
		}
	}

	// Следим за изменением системной темы
	if (window.matchMedia) {
		window
			.matchMedia("(prefers-color-scheme: dark)")
			.addEventListener("change", (e) => {
				if (!localStorage.getItem("skillSwitchTheme")) {
					if (e.matches) {
						document.body.classList.add("dark-theme");
					} else {
						document.body.classList.remove("dark-theme");
					}
				}
			});
	}
}

function toggleTheme() {
	document.body.classList.toggle("dark-theme");

	const isDark = document.body.classList.contains("dark-theme");
	localStorage.setItem("skillSwitchTheme", isDark ? "dark" : "light");

	// Анимация для мобильных
	if (isMobile) {
		const toggleSwitch = document.querySelector(".toggle-switch");
		if (toggleSwitch) {
			toggleSwitch.style.transform = isDark
				? "rotate(180deg)"
				: "rotate(0)";
			setTimeout(() => {
				toggleSwitch.style.transform = "";
			}, 300);
		}
	}
}

function initNavigation() {
	const navItems = document.querySelectorAll(".nav-item");
	const pages = document.querySelectorAll(".page");

	navItems.forEach((item) => {
		item.addEventListener("click", (e) => {
			e.preventDefault();
			const pageId = item.dataset.page;
			switchPage(pageId);

			// Вибрация для мобильных (если поддерживается)
			if (isMobile && navigator.vibrate) {
				navigator.vibrate(10);
			}
		});

		// Добавляем активное состояние при таче
		if (isTouchDevice) {
			item.addEventListener("touchstart", () => {
				item.classList.add("active-touch");
			});

			item.addEventListener("touchend", () => {
				setTimeout(() => {
					item.classList.remove("active-touch");
				}, 150);
			});
		}
	});

	window.addEventListener("hashchange", handleHashChange);
	handleHashChange();

	// Обработка жестов на мобильных
	if (isTouchDevice) {
		let touchStartX = 0;
		let touchStartY = 0;

		document.addEventListener("touchstart", (e) => {
			touchStartX = e.touches[0].clientX;
			touchStartY = e.touches[0].clientY;
		});

		document.addEventListener("touchend", (e) => {
			const touchEndX = e.changedTouches[0].clientX;
			const touchEndY = e.changedTouches[0].clientY;
			const diffX = touchEndX - touchStartX;
			const diffY = touchEndY - touchStartY;

			// Игнорируем вертикальные свайпы
			if (Math.abs(diffY) > Math.abs(diffX)) return;

			// Свайп влево/вправо для навигации
			if (Math.abs(diffX) > 50) {
				const currentPage = window.location.hash.substring(1) || "home";
				const pages = [
					"home",
					"services",
					"add-service",
					"exchanges",
					"chat",
					"profile",
				];
				const currentIndex = pages.indexOf(currentPage);

				if (diffX > 0 && currentIndex > 0) {
					// Свайп вправо - предыдущая страница
					switchPage(pages[currentIndex - 1]);
				} else if (diffX < 0 && currentIndex < pages.length - 1) {
					// Свайп влево - следующая страница
					switchPage(pages[currentIndex + 1]);
				}
			}
		});
	}
}

function switchPage(pageId) {
	// Закрываем сайдбар на мобильных
	if (isMobile) {
		const sidebar = document.querySelector(".sidebar");
		if (sidebar && sidebar.classList.contains("open")) {
			sidebar.classList.remove("open");
			document.body.style.overflow = "";
		}
	}

	document.querySelectorAll(".nav-item").forEach((item) => {
		item.classList.remove("active");
		if (item.dataset.page === pageId) {
			item.classList.add("active");
		}
	});

	document.querySelectorAll(".page").forEach((page) => {
		page.classList.remove("active");
		if (page.id === pageId) {
			page.classList.add("active");

			// Прокручиваем к верху на мобильных
			if (isMobile) {
				setTimeout(() => {
					window.scrollTo({ top: 0, behavior: "smooth" });
				}, 100);
			}
		}
	});

	window.location.hash = pageId;

	loadPageData(pageId);
}

function handleHashChange() {
	const hash = window.location.hash.substring(1) || "home";
	switchPage(hash);
}

function initMobileMenu() {
	const menuToggle = document.getElementById("menu-toggle");
	const sidebar = document.querySelector(".sidebar");

	if (menuToggle && sidebar) {
		menuToggle.addEventListener("click", () => {
			sidebar.classList.toggle("open");
			if (sidebar.classList.contains("open")) {
				document.body.style.overflow = "hidden";

				// Вибрация для мобильных
				if (isMobile && navigator.vibrate) {
					navigator.vibrate(20);
				}
			} else {
				document.body.style.overflow = "";
			}
		});

		// Закрытие по клику вне сайдбара
		document.addEventListener("click", (e) => {
			if (
				sidebar.classList.contains("open") &&
				!sidebar.contains(e.target) &&
				!menuToggle.contains(e.target)
			) {
				sidebar.classList.remove("open");
				document.body.style.overflow = "";
			}
		});

		// Закрытие по клавише Esc
		document.addEventListener("keydown", (e) => {
			if (e.key === "Escape" && sidebar.classList.contains("open")) {
				sidebar.classList.remove("open");
				document.body.style.overflow = "";
			}
		});

		// Закрытие свайпом на мобильных
		if (isTouchDevice) {
			let startX = 0;

			sidebar.addEventListener("touchstart", (e) => {
				startX = e.touches[0].clientX;
			});

			sidebar.addEventListener("touchmove", (e) => {
				const currentX = e.touches[0].clientX;
				const diff = startX - currentX;

				// Свайп влево для закрытия
				if (diff > 50 && sidebar.classList.contains("open")) {
					sidebar.classList.remove("open");
					document.body.style.overflow = "";
				}
			});
		}
	}
}

function initChat() {
	const chatInput = document.getElementById("chat-input");
	const sendBtn = document.getElementById("send-btn");

	if (chatInput && sendBtn) {
		// Enter для отправки
		chatInput.addEventListener("keypress", (e) => {
			if (e.key === "Enter" && !e.shiftKey) {
				e.preventDefault();
				sendMessage();

				// Вибрация для мобильных
				if (isMobile && navigator.vibrate) {
					navigator.vibrate(10);
				}
			}
		});

		// Кнопка отправки
		sendBtn.addEventListener("click", sendMessage);

		// Автоматический фокус на инпуте чата при открытии на мобильных
		if (isMobile) {
			chatInput.addEventListener("focus", () => {
				// Прокручиваем к инпуту при фокусе
				setTimeout(() => {
					chatInput.scrollIntoView({
						behavior: "smooth",
						block: "center",
					});
				}, 300);
			});
		}
	}
}

function sendMessage() {
	const chatInput = document.getElementById("chat-input");
	const message = chatInput.value.trim();

	if (!message || !window.services) return;

	const activeChatItem = document.querySelector(".chat-item.active");
	if (!activeChatItem) return;

	const chatId = parseInt(activeChatItem.dataset.chatId);

	const newMessage = services.addMessage(chatId, message);

	if (newMessage) {
		chatInput.value = "";

		services.renderChatMessages(chatId);

		const chatMessages = document.getElementById("chat-messages");
		if (chatMessages) {
			chatMessages.scrollTop = chatMessages.scrollHeight;
		}

		// Скрываем клавиатуру на мобильных после отправки
		if (isMobile) {
			chatInput.blur();
		}
	}
}

function loadInitialData() {
	if (window.services) {
		services.renderServices();
		services.renderExchanges();
		services.renderChats();
	}
}

function loadPageData(pageId) {
	switch (pageId) {
		case "services":
			if (window.services) {
				services.renderServices();
				const searchInput = document.getElementById("search-input");
				if (searchInput) {
					setTimeout(() => {
						searchInput.focus();
						// На мобильных показываем клавиатуру
						if (isMobile) {
							searchInput.setAttribute("inputmode", "search");
						}
					}, 300);
				}
			}
			break;

		case "exchanges":
			if (window.services) {
				services.renderExchanges();
			}
			break;

		case "chat":
			if (window.services) {
				services.renderChats();
				// Автофокус на инпут чата на мобильных
				if (isMobile) {
					setTimeout(() => {
						const chatInput = document.getElementById("chat-input");
						if (chatInput && !chatInput.disabled) {
							chatInput.focus();
						}
					}, 500);
				}
			}
			break;

		case "add-service":
			setTimeout(() => {
				const titleInput = document.getElementById("service-title");
				if (titleInput) {
					titleInput.focus();
					// На мобильных оптимизируем ввод
					if (isMobile) {
						titleInput.setAttribute("autocomplete", "off");
						titleInput.setAttribute("autocorrect", "off");
						titleInput.setAttribute("spellcheck", "false");
					}
				}
			}, 300);
			break;

		case "profile":
			// Обновляем данные профиля при открытии
			if (window.auth) {
				auth.updateUI();
			}
			break;
	}
}

function initSkillsModal() {
	const modal = document.getElementById("skills-modal");
	if (!modal) return;

	// Закрытие модального окна
	const closeBtn = document.getElementById("close-skills-modal");
	const cancelBtn = document.getElementById("cancel-skills-btn");

	if (closeBtn) {
		closeBtn.addEventListener("click", hideSkillsModal);
	}

	if (cancelBtn) {
		cancelBtn.addEventListener("click", hideSkillsModal);
	}

	modal.addEventListener("click", (e) => {
		if (e.target === modal) {
			hideSkillsModal();
		}
	});

	// Добавление навыка по нажатию Enter
	const skillInput = document.getElementById("skill-input");
	if (skillInput) {
		skillInput.addEventListener("keypress", (e) => {
			if (e.key === "Enter") {
				e.preventDefault();
				addSkillFromInput();
			}
		});

		// Оптимизация для мобильных
		if (isMobile) {
			skillInput.setAttribute("autocomplete", "off");
			skillInput.setAttribute("autocorrect", "off");
			skillInput.setAttribute("spellcheck", "false");
			skillInput.setAttribute("inputmode", "text");
		}
	}

	// Кнопка добавления навыка
	const addSkillBtn = document.getElementById("add-skill-btn");
	if (addSkillBtn) {
		addSkillBtn.addEventListener("click", addSkillFromInput);

		// Анимация нажатия для мобильных
		if (isTouchDevice) {
			addSkillBtn.addEventListener("touchstart", () => {
				addSkillBtn.style.transform = "scale(0.95)";
			});

			addSkillBtn.addEventListener("touchend", () => {
				addSkillBtn.style.transform = "";
			});
		}
	}

	// Популярные навыки
	document.querySelectorAll(".skill-suggestion").forEach((suggestion) => {
		suggestion.addEventListener("click", () => {
			const skill = suggestion.dataset.skill;
			addSkill(skill);
			if (skillInput) {
				skillInput.value = "";
				skillInput.focus();
			}

			// Анимация для мобильных
			if (isMobile) {
				suggestion.style.transform = "scale(0.9)";
				setTimeout(() => {
					suggestion.style.transform = "";
				}, 200);
			}
		});

		// Улучшаем тач-интерфейс
		if (isTouchDevice) {
			suggestion.addEventListener("touchstart", () => {
				suggestion.style.opacity = "0.7";
			});

			suggestion.addEventListener("touchend", () => {
				suggestion.style.opacity = "";
			});
		}
	});

	// Сохранение навыков
	const saveSkillsBtn = document.getElementById("save-skills-btn");
	if (saveSkillsBtn) {
		saveSkillsBtn.addEventListener("click", saveSkills);
	}

	// Адаптация модалки для мобильных
	if (isMobile) {
		modal.addEventListener(
			"touchmove",
			(e) => {
				e.stopPropagation();
			},
			{ passive: true }
		);
	}
}

function addSkillFromInput() {
	const skillInput = document.getElementById("skill-input");
	if (!skillInput) return;

	const skill = skillInput.value.trim();

	if (skill) {
		addSkill(skill);
		skillInput.value = "";
		skillInput.focus();

		// Вибрация для мобильных
		if (isMobile && navigator.vibrate) {
			navigator.vibrate(20);
		}
	}
}

function addSkill(skill) {
	// Проверяем, нет ли уже такого навыка
	const container = document.getElementById("skills-tags-container");
	if (!container) return;

	const existingSkills = Array.from(
		container.querySelectorAll(".skill-tag-editable span:first-child")
	).map((span) => span.textContent.trim());

	if (existingSkills.includes(skill)) {
		showNotification("Этот навык уже добавлен", "warning");

		// Легкая вибрация для мобильных
		if (isMobile && navigator.vibrate) {
			navigator.vibrate([50, 50, 50]);
		}
		return;
	}

	// Ограничиваем количество навыков
	if (existingSkills.length >= 15) {
		showNotification("Максимум 15 навыков", "warning");
		return;
	}

	// Создаем новый тег навыка
	const skillTag = document.createElement("div");
	skillTag.className = "skill-tag-editable";
	skillTag.innerHTML = `
        <span>${skill}</span>
        <button class="remove-skill" type="button" aria-label="Удалить навык ${skill}">&times;</button>
    `;

	// Добавляем обработчик удаления
	const removeBtn = skillTag.querySelector(".remove-skill");
	removeBtn.addEventListener("click", () => {
		skillTag.style.animation = "tagAppear 0.3s ease reverse";
		setTimeout(() => {
			skillTag.remove();
		}, 300);

		// Вибрация для мобильных
		if (isMobile && navigator.vibrate) {
			navigator.vibrate(30);
		}
	});

	container.appendChild(skillTag);

	// Прокручиваем к новому навыку на мобильных
	if (isMobile) {
		setTimeout(() => {
			skillTag.scrollIntoView({ behavior: "smooth", block: "nearest" });
		}, 100);
	}
}

function getCurrentSkills() {
	const container = document.getElementById("skills-tags-container");
	if (!container) return [];

	return Array.from(
		container.querySelectorAll(".skill-tag-editable span:first-child")
	)
		.map((span) => span.textContent.trim())
		.filter((skill) => skill.length > 0);
}

function saveSkills() {
	if (!window.auth || !auth.isAuthenticated()) {
		showNotification("Войдите в аккаунт для сохранения навыков", "error");
		hideSkillsModal();
		showAuthModal();
		return;
	}

	const skills = getCurrentSkills();

	if (skills.length === 0) {
		showNotification("Добавьте хотя бы один навык", "error");
		return;
	}

	if (skills.length > 15) {
		showNotification("Максимум 15 навыков", "warning");
		return;
	}

	if (auth.currentUser) {
		auth.currentUser.skills = skills;
		auth.saveUser();
		auth.updateUI();
		hideSkillsModal();
		showNotification("Навыки успешно обновлены", "success");

		// Вибрация успеха для мобильных
		if (isMobile && navigator.vibrate) {
			navigator.vibrate([100, 50, 100]);
		}
	}
}

function showSkillsModal() {
	if (!window.auth || !auth.isAuthenticated()) {
		showNotification(
			"Войдите в аккаунт для редактирования навыков",
			"error"
		);
		showAuthModal();
		return;
	}

	const modal = document.getElementById("skills-modal");
	if (!modal) return;

	// Загружаем текущие навыки пользователя
	const currentSkills = auth.getUser()?.skills || [];
	const container = document.getElementById("skills-tags-container");
	if (container) {
		container.innerHTML = "";

		// Добавляем текущие навыки
		currentSkills.forEach((skill) => {
			addSkill(skill);
		});
	}

	// Показываем модальное окно
	modal.style.display = "flex";
	document.body.style.overflow = "hidden";

	// Блокируем скролл фона на iOS
	document.body.style.position = "fixed";
	document.body.style.width = "100%";

	// Фокусируемся на поле ввода
	setTimeout(() => {
		const skillInput = document.getElementById("skill-input");
		if (skillInput) {
			skillInput.focus();

			// На мобильных показываем клавиатуру
			if (isMobile) {
				setTimeout(() => {
					skillInput.scrollIntoView({
						behavior: "smooth",
						block: "center",
					});
				}, 100);
			}
		}
	}, 100);
}

function hideSkillsModal() {
	const modal = document.getElementById("skills-modal");
	if (!modal) return;

	modal.style.display = "none";
	document.body.style.overflow = "";

	// Восстанавливаем скролл на iOS
	document.body.style.position = "";
	document.body.style.width = "";

	// Возвращаем фокус на предыдущий элемент
	if (isMobile) {
		setTimeout(() => {
			const activeElement = document.activeElement;
			if (activeElement && activeElement.blur) {
				activeElement.blur();
			}
		}, 10);
	}
}

function initUserProfile() {
	const userProfile = document.getElementById("user-profile");
	const userAvatar = document.getElementById("user-avatar");
	const userExchanges = document.getElementById("user-exchanges");

	if (userProfile) {
		userProfile.style.cursor = "pointer";
		userProfile.onclick = () => {
			if (window.auth && auth.isAuthenticated()) {
				switchPage("profile");
			} else {
				showAuthModal();
			}

			// Вибрация для мобильных
			if (isMobile && navigator.vibrate) {
				navigator.vibrate(10);
			}
		};

		// Улучшаем тач-интерфейс
		if (isTouchDevice) {
			userProfile.addEventListener("touchstart", () => {
				userProfile.style.transform = "scale(0.98)";
			});

			userProfile.addEventListener("touchend", () => {
				userProfile.style.transform = "";
			});
		}
	}

	if (userAvatar) {
		userAvatar.style.cursor = "pointer";
		userAvatar.onclick = () => {
			if (window.auth && auth.isAuthenticated()) {
				switchPage("profile");
			} else {
				showAuthModal();
			}
		};
	}

	if (userExchanges) {
		userExchanges.style.cursor = "pointer";
		userExchanges.onclick = showAuthModal;

		// Улучшаем для мобильных
		if (isMobile) {
			userExchanges.style.padding = "4px 0";
			userExchanges.style.minHeight = "44px";
			userExchanges.style.display = "flex";
			userExchanges.style.alignItems = "center";
		}
	}
}

// Глобальные функции
window.switchPage = switchPage;
window.editSkills = showSkillsModal; // Меняем на новую функцию
window.showSkillsModal = showSkillsModal;
window.hideSkillsModal = hideSkillsModal;

// Обработка тач-событий
if (isTouchDevice) {
	document.addEventListener("touchstart", () => {}, { passive: true });

	let lastTouchEnd = 0;
	document.addEventListener(
		"touchend",
		(e) => {
			const now = Date.now();
			if (now - lastTouchEnd <= 300) {
				e.preventDefault();
			}
			lastTouchEnd = now;
		},
		{ passive: false }
	);

	// Предотвращаем выделение текста при долгом тапе
	document.addEventListener("contextmenu", (e) => {
		if (e.target.tagName !== "INPUT" && e.target.tagName !== "TEXTAREA") {
			e.preventDefault();
		}
	});
}

// Обработка изменения ориентации
window.addEventListener("orientationchange", () => {
	setTimeout(() => {
		const sidebar = document.querySelector(".sidebar");
		if (sidebar) {
			sidebar.classList.remove("open");
		}

		// Закрываем модальные окна при повороте
		document.querySelectorAll(".modal").forEach((modal) => {
			if (modal.style.display === "flex") {
				modal.style.display = "none";
				document.body.style.overflow = "";
			}
		});
	}, 100);

	// Перезагружаем данные для адаптации к новой ориентации
	setTimeout(loadInitialData, 200);
});

// Наблюдатель за изменениями DOM для модальных окон
const observer = new MutationObserver((mutations) => {
	mutations.forEach((mutation) => {
		if (
			mutation.type === "attributes" &&
			mutation.attributeName === "style"
		) {
			const modalOpen = document.querySelector(
				'.modal[style*="display: flex"]'
			);
			if (modalOpen) {
				document.body.style.overflow = "hidden";
				// На iOS фиксируем позицию
				if (isMobile) {
					document.body.style.position = "fixed";
					document.body.style.width = "100%";
				}
			} else if (
				!document.querySelector('.modal[style*="display: flex"]')
			) {
				document.body.style.overflow = "";
				// На iOS восстанавливаем
				if (isMobile) {
					document.body.style.position = "";
					document.body.style.width = "";
				}
			}
		}
	});
});

observer.observe(document.body, {
	attributes: true,
	attributeFilter: ["style"],
});

// Первое посещение
window.addEventListener("load", () => {
	const isFirstVisit = !localStorage.getItem("skillSwitchFirstVisit");
	if (isFirstVisit && window.auth && !auth.isAuthenticated()) {
		setTimeout(() => {
			showNotification(
				"Добро пожаловать в Skill Switch! Зарегистрируйтесь, чтобы начать обмен услугами.",
				"info",
				10000
			);
		}, 2000);
		localStorage.setItem("skillSwitchFirstVisit", "true");
	}

	// Оптимизация загрузки для мобильных
	if (isMobile) {
		// Отложенная загрузка не критичных ресурсов
		setTimeout(() => {
			// Можно добавить загрузку дополнительных ресурсов
		}, 1000);
	}
});

// Проверка экономии трафика
if ("connection" in navigator && navigator.connection.saveData === true) {
	document.body.classList.add("save-data");

	// Упрощаем интерфейс для экономии трафика
	if (isMobile) {
		// Можно добавить дополнительные оптимизации
	}
}

// Service Worker для PWA
if ("serviceWorker" in navigator && "PushManager" in window) {
	window.addEventListener("load", () => {
		navigator.serviceWorker.register("/sw.js").catch((error) => {
			console.log("ServiceWorker registration failed:", error);
		});
	});
}

// Сетевые статусы
window.addEventListener("online", () => {
	showNotification("Соединение восстановлено", "success");
});

window.addEventListener("offline", () => {
	showNotification("Отсутствует интернет-соединение", "error");
});

// Оптимизация для медленных сетей
if (isMobile && navigator.connection) {
	const connection = navigator.connection;

	if (
		connection.effectiveType === "slow-2g" ||
		connection.effectiveType === "2g"
	) {
		document.body.classList.add("slow-connection");

		// Упрощаем интерфейс
		const styles = document.createElement("style");
		styles.textContent = `
            .slow-connection .service-card:hover,
            .slow-connection .stat-card:hover,
            .slow-connection .step-card:hover {
                transform: none;
                box-shadow: var(--shadow);
            }
            
            .slow-connection * {
                transition: none !important;
                animation: none !important;
            }
        `;
		document.head.appendChild(styles);
	}
}

// Предотвращение потери данных при перезагрузке
window.addEventListener("beforeunload", (e) => {
	const skillInput = document.getElementById("skill-input");
	const skillModal = document.getElementById("skills-modal");

	if (
		skillInput &&
		skillInput.value.trim() &&
		skillModal &&
		skillModal.style.display === "flex"
	) {
		e.preventDefault();
		e.returnValue =
			"У вас есть несохраненные изменения навыков. Вы уверены, что хотите уйти?";
		return e.returnValue;
	}
});

// Оптимизация батареи
if (isMobile) {
	// Отключаем анимации при низком заряде батареи
	if (navigator.getBattery) {
		navigator.getBattery().then((battery) => {
			if (battery.level < 0.2) {
				document.body.classList.add("low-battery");
			}

			battery.addEventListener("levelchange", () => {
				if (battery.level < 0.2) {
					document.body.classList.add("low-battery");
				} else {
					document.body.classList.remove("low-battery");
				}
			});
		});
	}
}

// Добавляем стили для low-battery режима
const lowBatteryStyles = document.createElement("style");
lowBatteryStyles.textContent = `
    .low-battery * {
        animation-duration: 0.01ms !important;
        animation-iteration-count: 1 !important;
        transition-duration: 0.01ms !important;
    }
    
    .low-battery .service-card:hover,
    .low-battery .stat-card:hover,
    .low-battery .step-card:hover {
        transform: none !important;
    }
`;
document.head.appendChild(lowBatteryStyles);
