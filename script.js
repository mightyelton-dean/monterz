// Main message to type out
const message =
  "Montezlewis, your good morning text meant the world to me. It made me feel so special and appreciated. I can't stop thinking about how much your words brightened my day. I hope you know how much you mean to me, and how grateful I am for you. ✨";

// Typing animation function
function typeMessage() {
  const messageElement = document.getElementById("mainMessage");
  let i = 0;

  function typeChar() {
    if (i < message.length) {
      messageElement.textContent += message.charAt(i);
      i++;
      // Randomize typing speed for more natural feel
      const speed = Math.random() * 100 + 50;
      setTimeout(typeChar, speed);
    } else {
      // Remove typing cursor after message is complete
      setTimeout(() => {
        messageElement.style.borderRight = "none";
      }, 1000);
    }
  }

  typeChar();
}

// Update clock in real time
function updateClock() {
  const clockElement = document.getElementById("currentTime");
  const now = new Date();
  const timeString = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
  clockElement.textContent = timeString;
}

// Create dynamic floating hearts with random positions
function createFloatingHearts() {
  const floatingElements = document.querySelector(".floating-elements");
  const hearts = floatingElements.querySelectorAll(".floating-heart");

  hearts.forEach((heart, index) => {
    const randomLeft = Math.random() * 100;
    const randomDuration = 3 + Math.random() * 2; // 3-5 seconds
    const randomDelay = index * 0.5 + Math.random() * 2;

    heart.style.setProperty("--random", randomLeft);
    heart.style.left = randomLeft + "%";
    heart.style.animationDuration = randomDuration + "s";
    heart.style.animationDelay = randomDelay + "s";
  });
}

// Response to "I'd love that" button
function showYesResponse() {
  const responseSection = document.getElementById("responseSection");
  const responseTitle = document.getElementById("responseTitle");
  const responseText = document.getElementById("responseText");
  const floatingHearts = document.getElementById("floatingHearts");

  responseTitle.textContent = "You just made my day! 💖";
  responseText.innerHTML = `
        I'm so happy you feel the same way! I love sharing moments, stories, and laughter with you. I want to know what makes you smile, what you're passionate about, and all the little things that make you... you. 
        <br><br>
        <strong>So... what's on your mind right now? 😊</strong>
    `;

  responseSection.style.display = "block";

  // Create extra floating hearts for celebration
  createCelebrationHearts(floatingHearts);

  // Smooth scroll to response
  setTimeout(() => {
    responseSection.scrollIntoView({ behavior: "smooth" });
  }, 300);
}

// Response to "Tell me more" button
function showMaybeResponse() {
  const responseSection = document.getElementById("responseSection");
  const responseTitle = document.getElementById("responseTitle");
  const responseText = document.getElementById("responseText");

  responseTitle.textContent = "Let me tell you more... 💬";
  responseText.innerHTML = `
        Imagine us just being ourselves, sharing our favorite memories, dreams, and random thoughts. I want to hear about what makes you happy, what inspires you, and all the little things that make you unique. 
        <br><br>
        I'm not looking for anything complicated – just real, genuine conversation with someone who means a lot to me. 
        <br><br>
        <strong>What do you say? Want to keep talking?</strong>
    `;

  responseSection.style.display = "block";

  // Smooth scroll to response
  setTimeout(() => {
    responseSection.scrollIntoView({ behavior: "smooth" });
  }, 300);
}

// Create celebration hearts when she says yes
function createCelebrationHearts(container) {
  for (let i = 0; i < 15; i++) {
    const heart = document.createElement("div");
    heart.className = "celebration-heart";
    heart.style.cssText = `
            position: absolute;
            width: ${10 + Math.random() * 15}px;
            height: ${10 + Math.random() * 15}px;
            background: rgba(255, 105, 180, 0.8);
            transform: rotate(45deg);
            left: ${Math.random() * 100}%;
            top: 100%;
            animation: celebrateFloat ${
              2 + Math.random() * 2
            }s ease-out forwards;
            animation-delay: ${i * 0.1}s;
        `;

    // Create heart shape
    heart.innerHTML = `
            <div style="
                position: absolute;
                width: 100%;
                height: 100%;
                background: rgba(255, 105, 180, 0.8);
                border-radius: 50%;
                top: -50%;
                left: 0;
            "></div>
            <div style="
                position: absolute;
                width: 100%;
                height: 100%;
                background: rgba(255, 105, 180, 0.8);
                border-radius: 50%;
                left: -50%;
                top: 0;
            "></div>
        `;

    container.appendChild(heart);

    // Remove heart after animation
    setTimeout(() => {
      if (heart.parentNode) {
        heart.parentNode.removeChild(heart);
      }
    }, 4000);
  }
}

// Add celebration heart animation to CSS dynamically
function addCelebrationAnimation() {
  const style = document.createElement("style");
  style.textContent = `
        @keyframes celebrateFloat {
            0% {
                transform: rotate(45deg) translateY(0px) scale(0);
                opacity: 1;
            }
            50% {
                transform: rotate(45deg) translateY(-200px) scale(1);
                opacity: 1;
            }
            100% {
                transform: rotate(45deg) translateY(-400px) scale(0);
                opacity: 0;
            }
        }
    `;
  document.head.appendChild(style);
}

// Add sparkle effect on mouse move
function addSparkleEffect() {
  document.addEventListener("mousemove", (e) => {
    if (Math.random() > 0.7) {
      // Only sometimes create sparkles
      const sparkle = document.createElement("div");
      sparkle.style.cssText = `
                position: fixed;
                width: 4px;
                height: 4px;
                background: white;
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                left: ${e.clientX}px;
                top: ${e.clientY}px;
                animation: sparkleAnimation 0.6s ease-out forwards;
            `;

      document.body.appendChild(sparkle);

      setTimeout(() => {
        if (sparkle.parentNode) {
          sparkle.parentNode.removeChild(sparkle);
        }
      }, 600);
    }
  });

  // Add sparkle animation
  const style = document.createElement("style");
  style.textContent = `
        @keyframes sparkleAnimation {
            0% {
                transform: scale(0);
                opacity: 1;
            }
            50% {
                transform: scale(1);
                opacity: 1;
            }
            100% {
                transform: scale(0);
                opacity: 0;
            }
        }
    `;
  document.head.appendChild(style);
}

// Initialize everything when page loads
document.addEventListener("DOMContentLoaded", function () {
  // Start typing animation after a short delay
  setTimeout(typeMessage, 1000);

  // Update clock immediately and then every second
  updateClock();
  setInterval(updateClock, 1000);

  // Set up floating hearts
  createFloatingHearts();

  // Add celebration animation styles
  addCelebrationAnimation();

  // Add sparkle effect
  addSparkleEffect();

  // Add some extra interactivity - hearts grow when hovered
  const hearts = document.querySelectorAll(".heart");
  hearts.forEach((heart) => {
    heart.addEventListener("mouseenter", () => {
      heart.style.transform = "rotate(45deg) scale(1.5)";
      heart.style.transition = "transform 0.3s ease";
    });

    heart.addEventListener("mouseleave", () => {
      heart.style.transform = "rotate(45deg) scale(1)";
    });
  });

  // Add click effect to main card
  const messageCard = document.querySelector(".message-card");
  messageCard.addEventListener("click", (e) => {
    if (e.target.tagName !== "BUTTON") {
      // Create a ripple effect
      const ripple = document.createElement("div");
      const rect = messageCard.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                width: 10px;
                height: 10px;
                background: rgba(255, 105, 180, 0.3);
                transform: scale(0);
                left: ${x - 5}px;
                top: ${y - 5}px;
                animation: rippleEffect 0.6s ease-out;
                pointer-events: none;
            `;

      messageCard.appendChild(ripple);

      setTimeout(() => {
        if (ripple.parentNode) {
          ripple.parentNode.removeChild(ripple);
        }
      }, 600);
    }
  });

  // Add ripple animation
  const style = document.createElement("style");
  style.textContent = `
        @keyframes rippleEffect {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
  document.head.appendChild(style);
});
