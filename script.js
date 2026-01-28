$(document).ready(function() {
    var envelope = $("#envelope");
    var btn_open = $("#open");
    var btn_reset = $("#reset");
    var btn_accept = $("#accept");
    var thankYouMessage = $("#thankYouMessage");
    var closeThankYouBtn = $("#closeThankYou");

    // Initialize visit counter
    initializeCounter();

    // Event listeners
    envelope.click(function() {
        open();
    });
    
    btn_open.click(function() {
        open();
        $(this).addClass("clicked");
    });
    
    btn_reset.click(function() {
        close();
        $(this).addClass("clicked");
    });

    btn_accept.click(function() {
        $(this).addClass("clicked");
        incrementCounter();
        showThankYouMessage();
        triggerCelebration();
    });

    closeThankYouBtn.click(function() {
        thankYouMessage.addClass("hidden");
    });

    // Hide thank you message when clicking outside
    $(document).click(function(e) {
        if (!$(e.target).closest('.thank-you-content').length && 
            !$(e.target).closest('#accept').length) {
            thankYouMessage.addClass("hidden");
        }
    });

    // Envelope functions
    function open() {
        envelope.addClass("open")
            .removeClass("close");
    }

    function close() {
        envelope.addClass("close")
            .removeClass("open");
    }

    // Show thank you message with animation
    function showThankYouMessage() {
        thankYouMessage.removeClass("hidden");
        setTimeout(function() {
            thankYouMessage.addClass("show");
        }, 10);
    }

    // Counter functions
    function initializeCounter() {
        let visitCount = localStorage.getItem('valentineVisitCount');
        if (!visitCount) {
            visitCount = 1;
        } else {
            visitCount = parseInt(visitCount) + 1;
        }
        localStorage.setItem('valentineVisitCount', visitCount);
        $("#visitCount").text(visitCount);
    }

    function incrementCounter() {
        let visitCount = parseInt(localStorage.getItem('valentineVisitCount')) || 1;
        visitCount++;
        localStorage.setItem('valentineVisitCount', visitCount);
        $("#visitCount").text(visitCount);
    }

    // Cursor-following hearts animation
    document.addEventListener('mousemove', function(e) {
        createHeartAtCursor(e.clientX, e.clientY);
    });

    function createHeartAtCursor(x, y) {
        // Only create hearts 30% of the time to avoid performance issues
        if (Math.random() > 0.7) return;

        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        
        // Random heart emoji variations
        const hearts = ['❤️', '💕', '💖', '💗', '💝'];
        heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';
        
        // Random offset for variety
        const offsetX = (Math.random() - 0.5) * 100;
        const offsetY = (Math.random() - 0.5) * 100;
        
        document.getElementById('heartContainer').appendChild(heart);
        
        // Animate the heart
        let opacity = 1;
        let yPos = y;
        let xPos = x;
        
        const animate = setInterval(function() {
            opacity -= 0.02;
            yPos -= 2;
            xPos += offsetX * 0.01;
            
            heart.style.opacity = opacity;
            heart.style.transform = `translate(${offsetX}px, ${-yPos + y}px) scale(${1 + opacity})`;
            
            if (opacity <= 0) {
                clearInterval(animate);
                heart.remove();
            }
        }, 20);
    }

    // Celebration animation
    function triggerCelebration() {
        // Create confetti/hearts burst
        for (let i = 0; i < 20; i++) {
            setTimeout(function() {
                const heart = document.createElement('div');
                heart.classList.add('celebration-heart');
                
                const hearts = ['❤️', '💕', '💖', '💗', '💝', '✨'];
                heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
                
                const randomX = Math.random() * window.innerWidth;
                const randomY = Math.random() * window.innerHeight;
                
                heart.style.left = randomX + 'px';
                heart.style.top = randomY + 'px';
                heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
                
                document.getElementById('heartContainer').appendChild(heart);
                
                // Remove after animation
                setTimeout(function() {
                    heart.remove();
                }, 2000);
            }, i * 50);
        }

        // Shake the envelope
        envelope.addClass('shake');
        setTimeout(function() {
            envelope.removeClass('shake');
        }, 500);
    }
});