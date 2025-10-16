

        // Telegram Bot Configuration
        const TELEGRAM_BOT_TOKEN = '7961694574:AAHZWpwcwAxH56NRWxV5gCbL9kLO4-JPs0k'; // Your bot token
        const TELEGRAM_CHAT_ID = '-1003156219577'; // Your channel ID
        
        // Note: To set up your Telegram bot:
        // 1. Message @BotFather on Telegram
        // 2. Create a new bot with /newbot command
        // 3. Get your bot token and replace 'YOUR_BOT_TOKEN_HERE'
        // 4. Get your chat ID and replace 'YOUR_CHAT_ID_HERE'
        // 5. Make sure your bot is added to the channel and has admin rights

        // Function to redirect to Telegram profile
        function redirectToTelegram() {
            window.open('https://t.me/theraxmatullaev007', '_blank');
        }

        // Form submission handler
        document.addEventListener('DOMContentLoaded', function() {
            const form = document.getElementById('contactForm');
            const submitBtn = document.querySelector('.btn-submit');
            
            if (form && submitBtn) {
                form.addEventListener('submit', async function(e) {
                    e.preventDefault();
                    
                    const phone = document.getElementById('phoneInput').value;
                    const name = document.getElementById('nameInput').value;
                
                // Validate form
                if (!phone || !name) {
                    showMessage('Iltimos, barcha maydonlarni to\'ldiring!', 'error');
                    return;
                }
                
                // Show loading state
                submitBtn.innerHTML = '<i class="bi bi-hourglass-split"></i> Yuborilmoqda...';
                submitBtn.disabled = true;
                
                try {
                    // Send to Telegram
                    await sendToTelegram(phone, name);
                    showMessage('Ma\'lumotlar muvaffaqiyatli yuborildi!', 'success');
                    form.reset();
                } catch (error) {
                    console.error('Error sending to Telegram:', error);
                    showMessage('Xatolik yuz berdi. Iltimos, qaytadan urinib ko\'ring.', 'error');
                } finally {
                    // Reset button
                    submitBtn.innerHTML = 'Yuborish';
                    submitBtn.disabled = false;
                }
            });
            }
        });

        // Function to send data to Telegram
        async function sendToTelegram(phone, name) {
            const message = `
🆕 Yangi mijoz ro'yxatdan o'tdi!

👤 Ism: ${name}
📞 Telefon: ${phone}
🕐 Vaqt: ${new Date().toLocaleString('uz-UZ')}
            `;

            const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
            
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    chat_id: TELEGRAM_CHAT_ID,
                    text: message,
                    parse_mode: 'HTML'
                })
            });

            if (!response.ok) {
                throw new Error('Telegram API error');
            }
        }

        // Function to show messages
        function showMessage(text, type) {
            // Remove existing messages
            const existingMessage = document.querySelector('.form-message');
            if (existingMessage) {
                existingMessage.remove();
            }

            // Create new message
            const message = document.createElement('div');
            message.className = `form-message alert alert-${type === 'success' ? 'success' : 'danger'}`;
            message.innerHTML = `
                <i class="bi bi-${type === 'success' ? 'check-circle' : 'exclamation-triangle'}"></i>
                ${text}
            `;
            
            // Insert message after form
            const form = document.querySelector('.contact-form');
            form.appendChild(message);
            
            // Auto remove after 5 seconds
            setTimeout(() => {
                if (message.parentNode) {
                    message.remove();
                }
            }, 5000);
        }

        // Product data and pagination
        let triggersData = [];
        let dozatorsData = [];
        let currentTriggerPage = 0;
        let currentDozatorPage = 0;
        
        // Responsive items per page
        function getItemsPerPage() {
            return window.innerWidth < 768 ? 4 : 6; // 4 for mobile, 6 for desktop
        }

        // Load triggers data from JSON
        async function loadTriggersData() {
            try {
                const response = await fetch('./locales/data/data.json');
                const data = await response.json();
                // Sort triggers by ID to ensure sequential display
                triggersData = data.triggers.sort((a, b) => {
                    const aNum = parseInt(a.id.replace('T', ''));
                    const bNum = parseInt(b.id.replace('T', ''));
                    return aNum - bNum;
                });
                return triggersData;
            } catch (error) {
                console.error('Error loading triggers data:', error);
                return [];
            }
        }

        // Load dozators data from JSON
        async function loadDozatorsData() {
            try {
                const response = await fetch('./locales/data/dozators.json');
                const data = await response.json();
                // Sort dozators by ID to ensure sequential display
                dozatorsData = data.dozators.sort((a, b) => {
                    const aNum = parseInt(a.id.replace('D', ''));
                    const bNum = parseInt(b.id.replace('D', ''));
                    return aNum - bNum;
                });
                return dozatorsData;
            } catch (error) {
                console.error('Error loading dozators data:', error);
                return [];
            }
        }

        // Render products for current page with animation
        function renderTriggersPage(page) {
            const itemsPerPage = getItemsPerPage();
            const startIndex = page * itemsPerPage;
            const endIndex = startIndex + itemsPerPage;
            const pageData = triggersData.slice(startIndex, endIndex);
            
            const topRow = document.querySelector('#top-row');
            const bottomRow = document.querySelector('#bottom-row');
            
            // if (!topRow || !bottomRow) {
            //     console.error('Top row or bottom row elements not found');
            //     return;
            // }

            // Add fade out animation
            topRow.style.opacity = '0';
            bottomRow.style.opacity = '0';
            topRow.style.transform = 'translateY(20px)';
            bottomRow.style.transform = 'translateY(20px)';

            // Wait for fade out, then update content and fade in
            setTimeout(() => {
                // Clear existing content
                topRow.innerHTML = '';
                bottomRow.innerHTML = '';

                // Responsive layout: 4 items for mobile (2+2), 6 items for desktop (3+3)
                const isMobile = window.innerWidth < 768;
                const topProducts = isMobile ? pageData.slice(0, 2) : pageData.slice(0, 3);
                const bottomProducts = isMobile ? pageData.slice(2, 4) : pageData.slice(3, 6);

                // Render top row
                topProducts.forEach(product => {
                    const productCard = createProductCard(product);
                    topRow.appendChild(productCard);
                });

                // Render bottom row
                bottomProducts.forEach(product => {
                    const productCard = createProductCard(product);
                    bottomRow.appendChild(productCard);
                });

                // Fade in animation
                topRow.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                bottomRow.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                topRow.style.opacity = '1';
                bottomRow.style.opacity = '1';
                topRow.style.transform = 'translateY(0)';
                bottomRow.style.transform = 'translateY(0)';

                // Update navigation button states
                updateTriggerNavigationButtons();
            }, 150);
        }

        // Render dozators for current page with animation
        function renderDozatorsPage(page) {
            const itemsPerPage = getItemsPerPage();
            const startIndex = page * itemsPerPage;
            const endIndex = startIndex + itemsPerPage;
            const pageData = dozatorsData.slice(startIndex, endIndex);
            
            const topRow = document.querySelector('#dozator-top-row');
            const bottomRow = document.querySelector('#dozator-bottom-row');
            
            if (!topRow || !bottomRow) {
                console.error('Dozator top row or bottom row elements not found');
                return;
            }

            // Add fade out animation
            topRow.style.opacity = '0';
            bottomRow.style.opacity = '0';
            topRow.style.transform = 'translateY(20px)';
            bottomRow.style.transform = 'translateY(20px)';

            // Wait for fade out, then update content and fade in
            setTimeout(() => {
                // Clear existing content
                topRow.innerHTML = '';
                bottomRow.innerHTML = '';

                // Responsive layout: 4 items for mobile (2+2), 6 items for desktop (3+3)
                const isMobile = window.innerWidth < 768;
                const topProducts = isMobile ? pageData.slice(0, 2) : pageData.slice(0, 3);
                const bottomProducts = isMobile ? pageData.slice(2, 4) : pageData.slice(3, 6);

                // Render top row
                topProducts.forEach(product => {
                    const productCard = createProductCard(product);
                    topRow.appendChild(productCard);
                });

                // Render bottom row
                bottomProducts.forEach(product => {
                    const productCard = createProductCard(product);
                    bottomRow.appendChild(productCard);
                });

                // Fade in animation
                topRow.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                bottomRow.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
                topRow.style.opacity = '1';
                bottomRow.style.opacity = '1';
                topRow.style.transform = 'translateY(0)';
                bottomRow.style.transform = 'translateY(0)';

                // Update navigation button states
                updateDozatorNavigationButtons();
            }, 150);
        }

        // Create product card element
        function createProductCard(product) {
            const col = document.createElement('div');
            col.className = 'col-md-4';
            
            col.innerHTML = `
                <div class="product-card-twotone product-card-animate">
                    <div class="product-image-top">
                        <img src="${product.image}" alt="${product.name}" class="img-fluid" loading="lazy">
                    </div>
                    <div class="product-footer-blue">
                        <div class="product-model-name">${product.name}</div>
                    </div>
                </div>
            `;
            
            // Add image load handling for dynamically created images
            const img = col.querySelector('img');
            img.addEventListener('load', function() {
                this.style.opacity = '1';
            });
            
            img.addEventListener('error', function() {
                console.warn('Product image failed to load:', this.src);
                this.style.opacity = '0.5';
                this.style.filter = 'grayscale(100%)';
            });
            
            return col;
        }

        // Update trigger navigation button states
        function updateTriggerNavigationButtons() {
            const prevButtons = document.querySelectorAll('.trigger-prev-btn');
            const nextButtons = document.querySelectorAll('.trigger-next-btn');
            
            const itemsPerPage = getItemsPerPage();
            const totalPages = Math.ceil(triggersData.length / itemsPerPage);
            
            // Update prev buttons
            prevButtons.forEach(btn => {
                btn.disabled = currentTriggerPage === 0;
                btn.style.opacity = currentTriggerPage === 0 ? '0.5' : '1';
            });
            
            // Update next buttons
            nextButtons.forEach(btn => {
                btn.disabled = currentTriggerPage >= totalPages - 1;
                btn.style.opacity = currentTriggerPage >= totalPages - 1 ? '0.5' : '1';
            });
        }

        // Update dozator navigation button states
        function updateDozatorNavigationButtons() {
            const prevButtons = document.querySelectorAll('.dozator-prev-btn');
            const nextButtons = document.querySelectorAll('.dozator-next-btn');
            
            const itemsPerPage = getItemsPerPage();
            const totalPages = Math.ceil(dozatorsData.length / itemsPerPage);
            
            // Update prev buttons
            prevButtons.forEach(btn => {
                btn.disabled = currentDozatorPage === 0;
                btn.style.opacity = currentDozatorPage === 0 ? '0.5' : '1';
            });
            
            // Update next buttons
            nextButtons.forEach(btn => {
                btn.disabled = currentDozatorPage >= totalPages - 1;
                btn.style.opacity = currentDozatorPage >= totalPages - 1 ? '0.5' : '1';
            });
        }

        // Navigation functions
        function prevTriggerPage() {
            if (currentTriggerPage > 0) {
                currentTriggerPage--;
                renderTriggersPage(currentTriggerPage);
            }
        }

        function nextTriggerPage() {
            const itemsPerPage = getItemsPerPage();
            const totalPages = Math.ceil(triggersData.length / itemsPerPage);
            if (currentTriggerPage < totalPages - 1) {
                currentTriggerPage++;
                renderTriggersPage(currentTriggerPage);
            }
        }

        function prevDozatorPage() {
            if (currentDozatorPage > 0) {
                currentDozatorPage--;
                renderDozatorsPage(currentDozatorPage);
            }
        }

        function nextDozatorPage() {
            const itemsPerPage = getItemsPerPage();
            const totalPages = Math.ceil(dozatorsData.length / itemsPerPage);
            if (currentDozatorPage < totalPages - 1) {
                currentDozatorPage++;
                renderDozatorsPage(currentDozatorPage);
            }
        }

        // Initialize triggers section
        async function initializeTriggers() {
            await loadTriggersData();
            if (triggersData.length > 0) {
                // Add initial animation class
                const topRow = document.querySelector('#top-row');
                const bottomRow = document.querySelector('#bottom-row');
                if (topRow && bottomRow) {
                    topRow.classList.add('product-row-animate');
                    bottomRow.classList.add('product-row-animate');
                }
                renderTriggersPage(0);
            }
        }

        // Initialize dozators section
        async function initializeDozators() {
            await loadDozatorsData();
            if (dozatorsData.length > 0) {
                // Add initial animation class
                const topRow = document.querySelector('#dozator-top-row');
                const bottomRow = document.querySelector('#dozator-bottom-row');
                if (topRow && bottomRow) {
                    topRow.classList.add('product-row-animate');
                    bottomRow.classList.add('product-row-animate');
                }
                renderDozatorsPage(0);
            }
        }

        // Product navigation functionality
        document.addEventListener('DOMContentLoaded', function() {
            // Initialize triggers pagination
            initializeTriggers();
            
            // Initialize dozators pagination
            initializeDozators();
            
            // Handle window resize to update layout
            window.addEventListener('resize', function() {
                // Re-render current pages with new layout
                renderTriggersPage(currentTriggerPage);
                renderDozatorsPage(currentDozatorPage);
            });
            
            // Mobile navigation now uses pagination instead of horizontal scrolling
            // The onclick handlers in HTML will handle the navigation
            // This ensures both top and bottom rows scroll together in mobile
        });
