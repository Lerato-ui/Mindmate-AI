// Mobile menu toggle
document.querySelector('.mobile-menu-btn').addEventListener('click', function() {
    document.querySelector('.nav-links').classList.toggle('active');
});

// Simple chatbot functionality
document.querySelector('.chat-input button')?.addEventListener('click', function() {
    const input = document.querySelector('.chat-input input');
    const message = input.value.trim();
    
    if (message) {
        // Add user message
        const userMessageEl = document.createElement('div');
        userMessageEl.classList.add('message', 'user-message');
        userMessageEl.textContent = message;
        document.querySelector('.chat-messages').appendChild(userMessageEl);
        
        // Clear input
        input.value = '';
        
        // Auto-scroll to bottom
        document.querySelector('.chat-messages').scrollTop = document.querySelector('.chat-messages').scrollHeight;
        
        // Simulate bot response after a short delay
        setTimeout(() => {
            const botResponse = getBotResponse(message);
            const botMessageEl = document.createElement('div');
            botMessageEl.classList.add('message', 'bot-message');
            botMessageEl.textContent = botResponse;
            document.querySelector('.chat-messages').appendChild(botMessageEl);
            
            // Auto-scroll to bottom
            document.querySelector('.chat-messages').scrollTop = document.querySelector('.chat-messages').scrollHeight;
        }, 1000);
    }
});

// Allow pressing Enter to send message
document.querySelector('.chat-input input')?.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.querySelector('.chat-input button').click();
    }
});

// Simple bot response logic
function getBotResponse(message) {
    const lowerMsg = message.toLowerCase();
    
    if (lowerMsg.includes('hello') || lowerMsg.includes('hi') || lowerMsg.includes('hey')) {
        return "Hello there! How are you feeling today?";
    } else if (lowerMsg.includes('sad') || lowerMsg.includes('unhappy') || lowerMsg.includes('depressed')) {
        return "I'm sorry to hear you're feeling this way. Would you like to try a quick breathing exercise to help?";
    } else if (lowerMsg.includes('anxious') || lowerMsg.includes('nervous') || lowerMsg.includes('worry')) {
        return "It's common to feel anxious sometimes. Remember to take deep breaths. Would you like to hear a calming technique?";
    } else if (lowerMsg.includes('happy') || lowerMsg.includes('good') || lowerMsg.includes('great')) {
        return "That's wonderful to hear! I'm glad you're feeling good today. Is there anything specific you'd like to talk about?";
    } else if (lowerMsg.includes('stress') || lowerMsg.includes('stressed')) {
        return "Stress can be challenging. MindMate has several meditation exercises that might help. Would you like me to suggest one?";
    } else if (lowerMsg.includes('thank')) {
        return "You're welcome! I'm here whenever you need to talk.";
    } else {
        return "Thank you for sharing. How has that been affecting your day?";
    }
}

// Mood tracker interaction
document.querySelectorAll('.mood-option').forEach(option => {
    option.addEventListener('click', function() {
        // Remove any existing selections
        document.querySelectorAll('.mood-option').forEach(opt => {
            opt.style.transform = '';
            opt.style.boxShadow = '';
        });
        
        // Highlight selected mood
        this.style.transform = 'scale(1.3)';
        this.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.2)';
        
        // Show confirmation message after a delay
        setTimeout(() => {
            alert('Thank you for sharing how you feel. Remember: all emotions are valid and temporary.');
        }, 500);
    });
});

// NEW: Show banner after 5 seconds
setTimeout(() => {
    document.querySelector('.banner-ad').classList.add('active');
}, 5000);

// NEW: Close banner
document.querySelector('.close-banner').addEventListener('click', function() {
    document.querySelector('.banner-ad').classList.remove('active');
});

// NEW: Banner button action
document.querySelector('.banner-btn').addEventListener('click', function() {
    const email = prompt("Please enter your email to subscribe:");
    if (email) {
        alert(`Thank you for subscribing with ${email}! You'll receive our next newsletter soon.`);
        document.querySelector('.banner-ad').classList.remove('active');
    }
});

// Newsletter form submission
document.querySelectorAll('.newsletter-form').forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        alert(`Thank you for subscribing with ${email}! You'll receive our next newsletter soon.`);
        this.reset();
        
        // Also close the banner if it's open
        document.querySelector('.banner-ad').classList.remove('active');
    });
});

// FAQ toggle functionality
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', function() {
        const answer = this.nextElementSibling;
        answer.classList.toggle('active');
        
        // Rotate icon if there is one
        const icon = this.querySelector('i');
        if (icon) {
            icon.style.transform = answer.classList.contains('active') ? 'rotate(180deg)' : 'rotate(0deg)';
        }
    });
});