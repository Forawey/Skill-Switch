class Services {
	constructor() {
		this.services = [];
		this.exchanges = [];
		this.chats = [];
		this.init();
	}

	init() {
		this.loadMockData();
		this.setupEventListeners();
	}

	loadMockData() {
		this.services = [
			{
				id: 1,
				title: "Разработка лендинга на HTML/CSS",
				category: "programming",
				description:
					"Создам адаптивный одностраничный сайт для вашего проекта. Современный дизайн, кроссбраузерная верстка.",
				author: "Алексей Петров",
				authorInitials: "АП",
				offer: "Уроки английского языка",
				time: 10,
				rating: 4.9,
				createdAt: "2024-01-15",
			},
			{
				id: 2,
				title: "Дизайн логотипа и брендбука",
				category: "design",
				description:
					"Разработаю уникальный логотип и фирменный стиль для вашего бренда. 3 варианта на выбор.",
				author: "Мария Ковалева",
				authorInitials: "МК",
				offer: "Консультация по JavaScript",
				time: 8,
				rating: 4.7,
				createdAt: "2024-02-10",
			},
			{
				id: 3,
				title: "Уроки английского языка (уровень B2)",
				category: "language",
				description:
					"Помогу улучшить разговорный английский, подготовлю к собеседованию. Опыт преподавания - 5 лет.",
				author: "Анна Смирнова",
				authorInitials: "АС",
				offer: "Верстка сайта",
				time: 5,
				rating: 4.8,
				createdAt: "2024-02-20",
			},
			{
				id: 4,
				title: "SMM-стратегия для Instagram",
				category: "marketing",
				description:
					"Разработаю контент-план и стратегию продвижения в Instagram. Анализ целевой аудитории.",
				author: "Дмитрий Волков",
				authorInitials: "ДВ",
				offer: "Дизайн презентации",
				time: 6,
				rating: 4.6,
				createdAt: "2024-02-25",
			},
			{
				id: 5,
				title: "Консультация по Python и Django",
				category: "programming",
				description:
					"Помогу разобраться с backend-разработкой на Python, архитектурой проекта, ORM Django.",
				author: "Сергей Новиков",
				authorInitials: "СН",
				offer: "Копирайтинг для сайта",
				time: 7,
				rating: 4.9,
				createdAt: "2024-03-01",
			},
			{
				id: 6,
				title: "UI/UX дизайн мобильного приложения",
				category: "design",
				description:
					"Создам прототип и дизайн мобильного приложения. User flow, интерактивный прототип в Figma.",
				author: "Ольга Морозова",
				authorInitials: "ОМ",
				offer: "Уроки немецкого языка",
				time: 12,
				rating: 4.8,
				createdAt: "2024-03-05",
			},
			{
				id: 7,
				title: "Бизнес-консультация для стартапов",
				category: "consulting",
				description:
					"Помогу с бизнес-моделью, стратегией продвижения и поиском инвесторов. Опыт в консалтинге - 8 лет.",
				author: "Павел Соколов",
				authorInitials: "ПС",
				offer: "Разработка веб-приложения",
				time: 15,
				rating: 4.7,
				createdAt: "2024-03-10",
			},
			{
				id: 8,
				title: "Курс разговорного английского",
				category: "language",
				description:
					"Индивидуальные занятия по разговорному английскому. Подготовка к путешествиям и работе с иностранцами.",
				author: "Елена Кузнецова",
				authorInitials: "ЕК",
				offer: "Дизайн логотипа",
				time: 8,
				rating: 4.9,
				createdAt: "2024-03-12",
			},
		];

		this.exchanges = [
			{
				id: 1,
				userService: "Верстка сайта",
				partnerService: "Уроки английского",
				partner: "Анна Смирнова",
				partnerInitials: "АС",
				userHours: 5,
				partnerHours: 5,
				status: "active",
				createdAt: "2024-02-15",
				startedAt: "2024-02-16",
				messages: [
					{
						id: 1,
						sender: "Анна Смирнова",
						text: "Привет! Алгоритм подобрал нас для обмена. Я вижу, вы предлагаете верстку сайта?",
						time: "10:25",
						type: "received",
					},
					{
						id: 2,
						sender: "Вы",
						text: "Да, именно! Я могу сверстать для вас лендинг. А вы преподаете английский?",
						time: "10:26",
						type: "sent",
					},
					{
						id: 3,
						sender: "Анна Смирнова",
						text: "Да, у меня 5 лет опыта преподавания. Специализируюсь на разговорном английском и подготовке к собеседованиям.",
						time: "10:27",
						type: "received",
					},
					{
						id: 4,
						sender: "Вы",
						text: "Отлично! Мне как раз нужна практика разговорного английского для работы с иностранными заказчиками.",
						time: "10:28",
						type: "sent",
					},
					{
						id: 5,
						sender: "Анна Смирнова",
						text: "Прекрасно! Давайте обсудим детали. Сколько часов верстки вы готовы предложить и в какие сроки?",
						time: "10:29",
						type: "received",
					},
				],
			},
			{
				id: 2,
				userService: "Дизайн логотипа",
				partnerService: "Консультация по JavaScript",
				partner: "Мария Ковалева",
				partnerInitials: "МК",
				userHours: 8,
				partnerHours: 8,
				status: "completed",
				createdAt: "2024-01-20",
				startedAt: "2024-01-21",
				completedAt: "2024-02-10",
				rating: 5,
				messages: [],
			},
			{
				id: 3,
				userService: "SMM-стратегия",
				partnerService: "Дизайн презентации",
				partner: "Дмитрий Волков",
				partnerInitials: "ДВ",
				userHours: 6,
				partnerHours: 6,
				status: "pending",
				createdAt: "2024-03-01",
				messages: [
					{
						id: 1,
						sender: "Дмитрий Волков",
						text: "Здравствуйте! Я готов начать обмен. Когда вам удобно обсудить детали?",
						time: "14:30",
						type: "received",
					},
				],
			},
		];

		this.chats = this.exchanges.map((exchange) => ({
			id: exchange.id,
			partner: exchange.partner,
			partnerInitials: exchange.partnerInitials,
			lastMessage:
				exchange.messages[exchange.messages.length - 1]?.text ||
				"Нет сообщений",
			unread: exchange.status === "pending",
			exchangeId: exchange.id,
		}));
	}

	searchServices(query) {
		if (!query.trim()) {
			return this.services;
		}

		const searchTerm = query.toLowerCase();
		return this.services.filter(
			(service) =>
				service.title.toLowerCase().includes(searchTerm) ||
				service.description.toLowerCase().includes(searchTerm) ||
				service.category.toLowerCase().includes(searchTerm) ||
				service.offer.toLowerCase().includes(searchTerm) ||
				service.author.toLowerCase().includes(searchTerm)
		);
	}

	addService(serviceData) {
		const newService = {
			id: this.services.length + 1,
			...serviceData,
			author: auth.getUser()?.name || "Аноним",
			authorInitials: auth.getUser()?.avatar || "А",
			rating: 0,
			createdAt: new Date().toISOString().split("T")[0],
		};

		this.services.unshift(newService);
		return newService;
	}

	getExchanges() {
		return this.exchanges;
	}

	addExchange(exchangeData) {
		const newExchange = {
			id: this.exchanges.length + 1,
			...exchangeData,
			status: "pending",
			createdAt: new Date().toISOString().split("T")[0],
			messages: [],
		};

		this.exchanges.unshift(newExchange);

		this.chats.unshift({
			id: newExchange.id,
			partner: newExchange.partner,
			partnerInitials: newExchange.partnerInitials,
			lastMessage: "Обмен создан",
			unread: false,
			exchangeId: newExchange.id,
		});

		return newExchange;
	}

	getChats() {
		return this.chats;
	}

	getChatMessages(chatId) {
		const exchange = this.exchanges.find((e) => e.id === chatId);
		return exchange ? exchange.messages : [];
	}

	addMessage(chatId, message, sender = "Вы") {
		const exchange = this.exchanges.find((e) => e.id === chatId);
		if (!exchange) return null;

		const newMessage = {
			id: exchange.messages.length + 1,
			sender,
			text: message,
			time: new Date().toLocaleTimeString([], {
				hour: "2-digit",
				minute: "2-digit",
			}),
			type: sender === "Вы" ? "sent" : "received",
		};

		exchange.messages.push(newMessage);

		const chat = this.chats.find((c) => c.id === chatId);
		if (chat) {
			chat.lastMessage = message;
			chat.unread = sender !== "Вы";
		}

		return newMessage;
	}

	setupEventListeners() {
		const searchInput = document.getElementById("search-input");
		const clearSearchBtn = document.getElementById("clear-search");

		if (searchInput) {
			let searchTimeout;
			searchInput.addEventListener("input", () => {
				clearTimeout(searchTimeout);
				searchTimeout = setTimeout(() => {
					this.renderServices(searchInput.value);

					if (clearSearchBtn) {
						clearSearchBtn.style.display = searchInput.value
							? "flex"
							: "none";
					}
				}, 300);
			});

			document.querySelectorAll(".search-tag").forEach((tag) => {
				tag.addEventListener("click", () => {
					const searchTerm = tag.dataset.search;
					searchInput.value = searchTerm;
					this.renderServices(searchTerm);

					if (clearSearchBtn) {
						clearSearchBtn.style.display = "flex";
					}
				});
			});

			if (clearSearchBtn) {
				clearSearchBtn.addEventListener("click", () => {
					searchInput.value = "";
					this.renderServices("");
					clearSearchBtn.style.display = "none";
					searchInput.focus();
				});
			}

			searchInput.addEventListener("keydown", (e) => {
				if (e.key === "Escape") {
					searchInput.value = "";
					this.renderServices("");
					if (clearSearchBtn) {
						clearSearchBtn.style.display = "none";
					}
				}
			});
		}

		const submitServiceBtn = document.getElementById("submit-service");
		if (submitServiceBtn) {
			submitServiceBtn.addEventListener("click", () => {
				if (!auth.isAuthenticated()) {
					showNotification(
						"Войдите в аккаунт, чтобы добавить услугу",
						"error"
					);
					showAuthModal();
					return;
				}

				const title = document
					.getElementById("service-title")
					.value.trim();
				const category =
					document.getElementById("service-category").value;
				const description = document
					.getElementById("service-description")
					.value.trim();
				const offer = document
					.getElementById("service-offer")
					.value.trim();
				const time = parseInt(
					document.getElementById("service-time").value
				);

				if (!title || !category || !description || !offer) {
					showNotification("Заполните все поля", "error");
					return;
				}

				if (time < 1 || time > 50) {
					showNotification(
						"Время должно быть от 1 до 50 часов",
						"error"
					);
					return;
				}

				submitServiceBtn.classList.add("loading");
				const originalText = submitServiceBtn.textContent;
				submitServiceBtn.textContent = "Добавление...";

				setTimeout(() => {
					const newService = this.addService({
						title,
						category,
						description,
						offer,
						time,
					});

					submitServiceBtn.classList.remove("loading");
					submitServiceBtn.textContent = originalText;

					document.getElementById("service-title").value = "";
					document.getElementById("service-category").value = "";
					document.getElementById("service-description").value = "";
					document.getElementById("service-offer").value = "";
					document.getElementById("service-time").value = "5";

					showNotification("Услуга успешно добавлена!", "success");

					switchPage("services");

					this.renderServices();
				}, 1000);
			});
		}

		document.addEventListener("click", (e) => {
			const chatBtn = e.target.closest(".chat-btn");
			if (chatBtn) {
				const exchangeId = chatBtn.dataset.exchangeId;
				if (exchangeId) {
					this.openChat(parseInt(exchangeId));
				}
			}
		});
	}

	renderServices(searchQuery = "") {
		const container = document.getElementById("services-container");
		const noResults = document.getElementById("no-results");

		if (!container) return;

		const services = this.searchServices(searchQuery);

		if (services.length === 0) {
			container.innerHTML = "";
			if (noResults) noResults.style.display = "block";
			return;
		}

		if (noResults) noResults.style.display = "none";

		const servicesHtml = services
			.map(
				(service) => `
        <div class="service-card">
            <div class="service-header">
                <span class="service-category">${this.getCategoryName(
					service.category
				)}</span>
                <h3 class="service-title">${service.title}</h3>
                <p class="service-description">${service.description}</p>
                
                <div class="service-meta-info">
                    <div class="service-rating">
                        <div class="rating-badge">
                            <i class="icon">star</i>
                            <span class="rating-value">${service.rating.toFixed(
								1
							)}</span>
                        </div>
                    </div>
                    
                    <div class="service-time">
                        <div class="time-badge">
                            <i class="icon">schedule</i>
                            <span class="time-value">${service.time} ч</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="service-footer">
                <div class="service-author">
                    <div class="author-avatar">${service.authorInitials}</div>
                    <div class="author-info">
                        <h4>${service.author}</h4>
                        <p>Обмен: ${service.offer}</p>
                    </div>
                </div>
                <button class="match-btn" data-service-id="${service.id}" ${
					!auth.isAuthenticated() ? "disabled" : ""
				}>
                    ${auth.isAuthenticated() ? "Обменяться" : "Войдите"}
                </button>
            </div>
        </div>
    `
			)
			.join("");

		container.innerHTML = servicesHtml;

		container.querySelectorAll(".match-btn").forEach((btn) => {
			btn.addEventListener("click", () => {
				const serviceId = parseInt(btn.dataset.serviceId);
				this.showMatchingModal(serviceId);
			});
		});
	}

	renderExchanges() {
		const container = document.getElementById("exchanges-list");
		const noExchanges = document.getElementById("no-exchanges");

		if (!container) return;

		const exchanges = this.getExchanges();

		if (exchanges.length === 0) {
			container.innerHTML = "";
			if (noExchanges) noExchanges.style.display = "block";
			return;
		}

		if (noExchanges) noExchanges.style.display = "none";

		const exchangesHtml = exchanges
			.map(
				(exchange) => `
            <div class="exchange-item">
                <div class="exchange-info">
                    <div class="exchange-title">${exchange.userService} ↔ ${
					exchange.partnerService
				}</div>
                    <div class="exchange-partner">
                        <div class="author-avatar">${
							exchange.partnerInitials
						}</div>
                        <div>
                            <div style="font-weight: 600">${
								exchange.partner
							}</div>
                            <div style="font-size: 14px; color: var(--text-light)">
                                ${exchange.userHours} часов / ${
					exchange.partnerHours
				} часов
                            </div>
                        </div>
                    </div>
                    <span class="exchange-status status-${exchange.status}">
                        ${this.getStatusText(exchange.status)}
                    </span>
                </div>
                <div class="exchange-actions">
                    <button class="action-btn chat-btn" data-exchange-id="${
						exchange.id
					}">
                        Чат
                    </button>
                    ${
						exchange.status === "pending"
							? `
                        <button class="action-btn review-btn" data-exchange-id="${exchange.id}">
                            Подтвердить
                        </button>
                    `
							: exchange.status === "active"
							? `
                        <button class="action-btn review-btn" data-exchange-id="${exchange.id}">
                            Завершить
                        </button>
                    `
							: exchange.status === "completed"
							? `
                        <button class="action-btn review-btn" data-exchange-id="${exchange.id}">
                            Оставить отзыв
                        </button>
                    `
							: ""
					}
                </div>
            </div>
        `
			)
			.join("");

		container.innerHTML = exchangesHtml;
	}

	renderChats() {
		const container = document.getElementById("chat-list-items");
		if (!container) return;

		const chats = this.getChats();

		const chatsHtml = chats
			.map(
				(chat) => `
            <div class="chat-item" data-chat-id="${chat.id}">
                <div class="chat-partner">
                    <div class="author-avatar">${chat.partnerInitials}</div>
                    <div>
                        <div style="font-weight: 600">${chat.partner}</div>
                        <div style="font-size: 13px; color: var(--text-light)">
                            Обмен ${chat.id}
                        </div>
                    </div>
                    ${
						chat.unread
							? '<span class="unread-indicator"></span>'
							: ""
					}
                </div>
                <div class="last-message">${chat.lastMessage}</div>
            </div>
        `
			)
			.join("");

		container.innerHTML = chatsHtml;

		container.querySelectorAll(".chat-item").forEach((item) => {
			item.addEventListener("click", () => {
				const chatId = parseInt(item.dataset.chatId);
				this.openChat(chatId);
			});
		});
	}

	renderChatMessages(chatId) {
		const container = document.getElementById("chat-messages");
		const chatInput = document.getElementById("chat-input");
		const sendBtn = document.getElementById("send-btn");
		const currentChatAvatar = document.getElementById(
			"current-chat-avatar"
		);
		const currentChatName = document.getElementById("current-chat-name");
		const currentExchangeDetails = document.getElementById(
			"current-exchange-details"
		);

		if (!container) return;

		const exchange = this.exchanges.find((e) => e.id === chatId);
		if (!exchange) {
			container.innerHTML =
				'<div class="no-messages">Выберите чат для начала общения</div>';
			if (chatInput) chatInput.disabled = true;
			if (sendBtn) sendBtn.disabled = true;
			if (currentChatAvatar) currentChatAvatar.textContent = "?";
			if (currentChatName) currentChatName.textContent = "Выберите чат";
			if (currentExchangeDetails) currentExchangeDetails.textContent = "";
			return;
		}

		if (currentChatAvatar)
			currentChatAvatar.textContent = exchange.partnerInitials;
		if (currentChatName) currentChatName.textContent = exchange.partner;
		if (currentExchangeDetails) {
			currentExchangeDetails.textContent = `${exchange.userService} ↔ ${exchange.partnerService}`;
		}

		if (chatInput) chatInput.disabled = false;
		if (sendBtn) sendBtn.disabled = false;

		const messages = exchange.messages;

		if (messages.length === 0) {
			container.innerHTML = `
                <div class="no-messages">
                    <i class="icon">chat</i>
                    <h3>Начните общение</h3>
                    <p>Обсудите детали обмена с партнером</p>
                </div>
            `;
			return;
		}

		const messagesHtml = messages
			.map(
				(msg) => `
            <div class="message ${msg.type}">
                ${msg.text}
                <div class="message-time">${msg.time}</div>
            </div>
        `
			)
			.join("");

		container.innerHTML = messagesHtml;

		container.scrollTop = container.scrollHeight;

		const chat = this.chats.find((c) => c.id === chatId);
		if (chat) chat.unread = false;

		this.renderChats();
	}

	openChat(chatId) {
		switchPage("chat");

		document.querySelectorAll(".chat-item").forEach((item) => {
			item.classList.remove("active");
			if (parseInt(item.dataset.chatId) === chatId) {
				item.classList.add("active");
			}
		});

		setTimeout(() => {
			this.renderChatMessages(chatId);
		}, 100);
	}

	showMatchingModal(serviceId) {
		const service = this.services.find((s) => s.id === serviceId);
		if (!service) return;

		const modal = document.getElementById("matching-modal");
		if (!modal) return;

		const matchPercentage = Math.floor(Math.random() * 30) + 70;

		const userMatchAvatar = document.getElementById("user-match-avatar");
		const userMatchService = document.getElementById("user-match-service");
		const partnerMatchAvatar = document.getElementById(
			"partner-match-avatar"
		);
		const partnerMatchService = document.getElementById(
			"partner-match-service"
		);
		const exchangeConditions = document.getElementById(
			"exchange-conditions"
		);
		const matchPercentageEl = document.getElementById("match-percentage");

		if (userMatchAvatar)
			userMatchAvatar.textContent = auth.getUser()?.avatar || "?";
		if (userMatchService)
			userMatchService.textContent = service.offer || "Ваша услуга";
		if (partnerMatchAvatar)
			partnerMatchAvatar.textContent = service.authorInitials;
		if (partnerMatchService)
			partnerMatchService.textContent = service.title;
		if (exchangeConditions) {
			exchangeConditions.textContent = `${service.time} часов ${service.offer} ↔ ${service.time} часов ${service.title}`;
		}
		if (matchPercentageEl)
			matchPercentageEl.textContent = `${matchPercentage}%`;

		modal.style.display = "flex";
		document.body.style.overflow = "hidden";

		const startChatBtn = document.getElementById("start-chat-btn");
		if (startChatBtn) {
			const originalHandler = startChatBtn.onclick;
			startChatBtn.onclick = () => {
				const newExchange = this.addExchange({
					userService: service.offer,
					partnerService: service.title,
					partner: service.author,
					partnerInitials: service.authorInitials,
					userHours: service.time,
					partnerHours: service.time,
				});

				modal.style.display = "none";
				document.body.style.overflow = "";

				this.openChat(newExchange.id);

				showNotification(
					"Обмен создан! Начните общение с партнером",
					"success"
				);

				startChatBtn.onclick = originalHandler;
			};
		}

		const cancelMatchBtn = document.getElementById("cancel-match");
		if (cancelMatchBtn) {
			cancelMatchBtn.onclick = () => {
				modal.style.display = "none";
				document.body.style.overflow = "";
			};
		}

		modal.onclick = (e) => {
			if (e.target === modal) {
				modal.style.display = "none";
				document.body.style.overflow = "";
			}
		};

		const closeBtn = document.getElementById("close-matching-modal");
		if (closeBtn) {
			closeBtn.onclick = () => {
				modal.style.display = "none";
				document.body.style.overflow = "";
			};
		}
	}

	getCategoryName(category) {
		const categories = {
			programming: "Программирование",
			design: "Дизайн",
			language: "Изучение языков",
			marketing: "Маркетинг",
			consulting: "Консалтинг",
			other: "Другое",
		};
		return categories[category] || category;
	}

	getStatusText(status) {
		const statuses = {
			pending: "Ожидание",
			active: "В процессе",
			completed: "Завершен",
		};
		return statuses[status] || status;
	}
}

const services = new Services();

window.services = services;
