/* C:\Users\Santhosh kumar V\.gemini\antigravity\scratch\ravi-birthday\script.js */

document.addEventListener("DOMContentLoaded", () => {
  // Elements
  const loginPage = document.getElementById("login-page");
  const surprisePage = document.getElementById("surprise-page");
  const usernameInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const loginBtn = document.getElementById("login-btn");
  const errorMsg = document.getElementById("error-msg");
  
  // Custom Music Player Elements
  const playPauseBtn = document.getElementById("play-pause-btn");
  const nextBtn = document.getElementById("next-btn");
  const volumeSlider = document.getElementById("volume-slider");
  const trackNameDisplay = document.getElementById("track-name");
  const visualizer = document.getElementById("visualizer");
  
  // Audio configuration
  // The user requested 2 songs only.
  // Pre-configured with beautiful royalty-free tracks. Can be replaced with actual Tamil MP3s.
  const playlist = [
    {
      name: "Yele Yele Dosthu Da Vibe (Emotional)",
      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" // Soft ambient/acoustic instrumental vibe
    },
    {
      name: "True Friendship Tribute (Celebration)",
      url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" // Upbeat celebration vibe
    }
  ];
  
  let currentTrackIndex = 0;
  const audio = new Audio();
  audio.src = playlist[currentTrackIndex].url;
  audio.loop = true;
  audio.volume = 0.5; // default volume
  
  // Updates current track text
  function updatePlayerUI() {
    trackNameDisplay.textContent = playlist[currentTrackIndex].name;
    if (audio.paused) {
      playPauseBtn.innerHTML = '<i class="fas fa-play"></i>';
      visualizer.classList.add("paused");
    } else {
      playPauseBtn.innerHTML = '<i class="fas fa-pause"></i>';
      visualizer.classList.remove("paused");
    }
  }

  updatePlayerUI();

  // Play/Pause function
  function togglePlay() {
    if (audio.paused) {
      audio.play().then(() => {
        updatePlayerUI();
      }).catch(err => {
        console.log("Autoplay blocked or audio failed:", err);
      });
    } else {
      audio.pause();
      updatePlayerUI();
    }
  }

  // Next Track function
  function nextTrack() {
    currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
    const wasPlaying = !audio.paused;
    audio.src = playlist[currentTrackIndex].url;
    updatePlayerUI();
    if (wasPlaying) {
      audio.play().catch(e => console.log(e));
    }
  }

  // Event Listeners for Player
  playPauseBtn.addEventListener("click", togglePlay);
  nextBtn.addEventListener("click", nextTrack);
  volumeSlider.addEventListener("input", (e) => {
    audio.volume = e.target.value;
  });

  // Login Authentication Form
  function attemptLogin() {
    const username = usernameInput.value.trim().toLowerCase();
    const password = passwordInput.value;

    if (username === "ravi" && password === "santhosh") {
      // Success! Clear error state
      errorMsg.classList.remove("visible");
      
      // Add a cool digital flicker class to container before disappearing
      document.querySelector(".login-container").style.animation = "shake 0.2s 3";
      
      setTimeout(() => {
        // Trigger smooth fade-out and slide-up transition
        loginPage.classList.add("hidden");
        surprisePage.classList.remove("hidden");
        
        // Setup visualizer and audio state
        audio.play().then(() => {
          updatePlayerUI();
        }).catch(err => {
          console.log("Audio autoplay require user gesture. Click anywhere on page to trigger.", err);
        });

        // Launch initial celebratory effects
        triggerInitialFireworks();
        triggerBirthdayConfetti();
      }, 600);
    } else {
      // Fail!
      errorMsg.textContent = "ACCESS DENIED: INVALID DECRYPT KEY";
      errorMsg.classList.add("visible");
      usernameInput.focus();
      // Reset animations
      setTimeout(() => {
        errorMsg.classList.remove("visible");
      }, 3000);
    }
  }

  loginBtn.addEventListener("click", attemptLogin);
  
  // Login with enter key
  passwordInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") attemptLogin();
  });
  usernameInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") attemptLogin();
  });

  // Click handler on surprise page body to resume music if browser blocked autoplay
  document.body.addEventListener("click", () => {
    if (!surprisePage.classList.contains("hidden") && audio.paused && !playPauseBtn.dataset.clicked) {
      audio.play().then(updatePlayerUI).catch(e => console.log(e));
    }
  });
  
  playPauseBtn.addEventListener("click", () => {
    playPauseBtn.dataset.clicked = "true";
  });

  // ==========================================================================
  // CUSTOM CANVAS PARTICLES, FIREWORKS, AND CONFETTI ENGINE
  // ==========================================================================
  const canvas = document.getElementById("particles-canvas");
  const ctx = canvas.getContext("2d");
  
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;
  
  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const stars = [];
  const fireworks = [];
  const confettis = [];
  
  // Configure colors matching neon themes
  const neonColors = ["#00f0ff", "#0072ff", "#9d4edd", "#ff3366", "#ffffff", "#00ff66"];

  class Star {
    constructor() {
      this.reset();
      this.y = Math.random() * height; // distribute across height initially
    }
    
    reset() {
      this.x = Math.random() * width;
      this.y = height + 10;
      this.size = Math.random() * 2 + 0.5;
      this.speed = Math.random() * 0.5 + 0.2;
      this.alpha = Math.random() * 0.5 + 0.3;
      this.alphaDir = Math.random() > 0.5 ? 0.01 : -0.01;
    }
    
    update() {
      this.y -= this.speed;
      this.alpha += this.alphaDir;
      if (this.alpha > 0.8 || this.alpha < 0.2) {
        this.alphaDir = -this.alphaDir;
      }
      if (this.y < -10) {
        this.reset();
      }
    }
    
    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.fillStyle = "rgba(0, 240, 255, 0.8)";
      ctx.shadowBlur = 5;
      ctx.shadowColor = "#00f0ff";
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  class Confetti {
    constructor(x, y) {
      this.x = x || Math.random() * width;
      this.y = y || -20;
      this.size = Math.random() * 6 + 4;
      this.color = neonColors[Math.floor(Math.random() * neonColors.length)];
      this.speedX = Math.random() * 2 - 1;
      this.speedY = Math.random() * 3 + 2;
      this.rotation = Math.random() * 360;
      this.rotationSpeed = Math.random() * 3 - 1.5;
    }
    
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      this.rotation += this.rotationSpeed;
    }
    
    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.fillStyle = this.color;
      ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
      ctx.restore();
    }
  }

  class FireworkParticle {
    constructor(x, y, color) {
      this.x = x;
      this.y = y;
      this.color = color;
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 6 + 2;
      this.speedX = Math.cos(angle) * speed;
      this.speedY = Math.sin(angle) * speed;
      this.gravity = 0.08;
      this.alpha = 1;
      this.decay = Math.random() * 0.015 + 0.01;
      this.size = Math.random() * 2 + 1;
    }
    
    update() {
      this.speedY += this.gravity;
      this.x += this.speedX;
      this.y += this.speedY;
      this.alpha -= this.decay;
    }
    
    draw() {
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 8;
      ctx.shadowColor = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  class Rocket {
    constructor(targetX, targetY) {
      this.x = Math.random() * width;
      this.y = height + 10;
      this.targetX = targetX;
      this.targetY = targetY;
      this.speed = 12;
      
      const dx = targetX - this.x;
      const dy = targetY - this.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      this.speedX = (dx / distance) * this.speed;
      this.speedY = (dy / distance) * this.speed;
      
      this.color = neonColors[Math.floor(Math.random() * neonColors.length)];
      this.exploded = false;
    }
    
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      
      // Explode when near target altitude
      if (this.speedY < 0 && this.y <= this.targetY + 15) {
        this.explode();
      }
    }
    
    explode() {
      this.exploded = true;
      const count = Math.random() * 60 + 50;
      for (let i = 0; i < count; i++) {
        fireworks.push(new FireworkParticle(this.x, this.y, this.color));
      }
    }
    
    draw() {
      ctx.save();
      ctx.fillStyle = "#fff";
      ctx.shadowBlur = 10;
      ctx.shadowColor = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  // Populate background starfield
  for (let i = 0; i < 80; i++) {
    stars.push(new Star());
  }

  // Trigger confetti burst
  function triggerBirthdayConfetti() {
    const burstCount = 150;
    for (let i = 0; i < burstCount; i++) {
      confettis.push(new Confetti(Math.random() * width, -10 - Math.random() * 150));
    }
  }

  // Launch a firework rocket
  function launchFirework(targetX, targetY) {
    rockets.push(new Rocket(targetX, targetY));
  }

  const rockets = [];

  // Launch multiple fireworks at login
  function triggerInitialFireworks() {
    const totalCount = 6;
    for (let i = 0; i < totalCount; i++) {
      setTimeout(() => {
        const tx = Math.random() * (width - 200) + 100;
        const ty = Math.random() * (height / 2) + 100;
        launchFirework(tx, ty);
      }, i * 400);
    }
  }

  // Allow clicking on surprise screen to shoot custom fireworks
  surprisePage.addEventListener("click", (e) => {
    // Prevent launch if clicking controls or inputs
    if (e.target.closest('.music-player-bar') || e.target.closest('.scroll-indicator')) return;
    launchFirework(e.clientX, e.clientY);
  });

  // Animation Loop
  function loop() {
    ctx.clearRect(0, 0, width, height);

    // 1. Stars Update
    stars.forEach(star => {
      star.update();
      star.draw();
    });

    // 2. Rockets Update
    for (let i = rockets.length - 1; i >= 0; i--) {
      rockets[i].update();
      if (rockets[i].exploded) {
        rockets.splice(i, 1);
      } else {
        rockets[i].draw();
      }
    }

    // 3. Fireworks Update
    for (let i = fireworks.length - 1; i >= 0; i--) {
      fireworks[i].update();
      if (fireworks[i].alpha <= 0) {
        fireworks.splice(i, 1);
      } else {
        fireworks[i].draw();
      }
    }

    // 4. Confetti Update
    for (let i = confettis.length - 1; i >= 0; i--) {
      confettis[i].update();
      if (confettis[i].y > height + 20) {
        // if surprise page is active, let them fall continuously in small portions
        if (!surprisePage.classList.contains("hidden") && Math.random() < 0.1) {
          confettis[i] = new Confetti();
        } else {
          confettis.splice(i, 1);
        }
      } else {
        confettis[i].draw();
      }
    }

    requestAnimationFrame(loop);
  }

  // Start Canvas loop
  loop();

  // Periodically fire fireworks automatically to keep celebration alive
  setInterval(() => {
    if (!surprisePage.classList.contains("hidden")) {
      const tx = Math.random() * (width - 200) + 100;
      const ty = Math.random() * (height / 2.5) + 100;
      launchFirework(tx, ty);
    }
  }, 5000);
});
