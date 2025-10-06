// ShortifyAI - Main JavaScript Functionality

class ShortifyAI {
    constructor() {
        this.isProcessing = false;
        this.generatedClips = [];
        this.init();
    }

    init() {
        this.initTypewriter();
        this.initEventListeners();
        this.initAnimations();
        this.initStatsCounter();
    }

    initTypewriter() {
        const typed = new Typed('#typed-text', {
            strings: [
                'Transform Videos Into Viral Shorts',
                'AI-Powered Content Creation',
                'Grow Your Audience Faster',
                'Save Hours of Editing Time'
            ],
            typeSpeed: 60,
            backSpeed: 40,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }

    initEventListeners() {
        // Duration slider
        const durationSlider = document.getElementById('duration-slider');
        const durationDisplay = document.getElementById('duration-display');
        
        durationSlider.addEventListener('input', (e) => {
            durationDisplay.textContent = e.target.value + 's';
        });

        // Convert button
        const convertBtn = document.getElementById('convert-btn');
        convertBtn.addEventListener('click', () => this.handleConversion());

        // Process more button
        const processMoreBtn = document.getElementById('process-more-btn');
        if (processMoreBtn) {
            processMoreBtn.addEventListener('click', () => this.resetInterface());
        }

        // Download all button
        const downloadAllBtn = document.getElementById('download-all-btn');
        if (downloadAllBtn) {
            downloadAllBtn.addEventListener('click', () => this.handleBatchDownload());
        }

        // Mobile menu
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        if (mobileMenuBtn) {
            mobileMenuBtn.addEventListener('click', () => this.toggleMobileMenu());
        }

        // URL input validation
        const urlInput = document.getElementById('youtube-url');
        urlInput.addEventListener('input', (e) => this.validateURL(e.target.value));
    }

    validateURL(url) {
        const youtubeRegex = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+/;
        const convertBtn = document.getElementById('convert-btn');
        
        if (youtubeRegex.test(url)) {
            convertBtn.disabled = false;
            convertBtn.classList.remove('opacity-50', 'cursor-not-allowed');
        } else {
            convertBtn.disabled = true;
            convertBtn.classList.add('opacity-50', 'cursor-not-allowed');
        }
    }

    async handleConversion() {
        if (this.isProcessing) return;

        const url = document.getElementById('youtube-url').value;
        if (!url) {
            this.showNotification('Please enter a YouTube URL', 'error');
            return;
        }

        this.isProcessing = true;
        this.showProcessingSection();
        await this.simulateProcessing();
        this.generateClips();
        this.showResults();
        this.isProcessing = false;
    }

    showProcessingSection() {
        document.getElementById('processing-section').classList.remove('hidden');
        document.querySelector('.glass-card').style.display = 'none';
        
        // Animate processing section appearance
        anime({
            targets: '#processing-section',
            opacity: [0, 1],
            translateY: [50, 0],
            duration: 800,
            easing: 'easeOutCubic'
        });
    }

    async simulateProcessing() {
        const progressBar = document.getElementById('progress-bar');
        const processingStatus = document.getElementById('processing-status');
        const clipsFound = document.getElementById('clips-found');
        const viralityScore = document.getElementById('virality-score');
        const processingTime = document.getElementById('processing-time');

        const stages = [
            { status: 'Analyzing video content and audio...', progress: 20 },
            { status: 'Identifying key moments and highlights...', progress: 40 },
            { status: 'Generating optimal clip segments...', progress: 60 },
            { status: 'Adding captions and effects...', progress: 80 },
            { status: 'Finalizing shorts for all platforms...', progress: 100 }
        ];

        for (let i = 0; i < stages.length; i++) {
            const stage = stages[i];
            
            // Update status text
            processingStatus.textContent = stage.status;
            
            // Animate progress bar
            anime({
                targets: progressBar,
                width: stage.progress + '%',
                duration: 800,
                easing: 'easeOutCubic'
            });

            // Update counters
            const currentClips = Math.floor(Math.random() * 3) + 3;
            const currentScore = Math.floor(Math.random() * 20) + 75;
            const currentTime = Math.floor(stage.progress / 20);

            anime({
                targets: clipsFound,
                innerHTML: [parseInt(clipsFound.textContent), currentClips],
                duration: 800,
                round: 1,
                easing: 'easeOutCubic'
            });

            anime({
                targets: viralityScore,
                innerHTML: [parseInt(viralityScore.textContent), currentScore],
                duration: 800,
                round: 1,
                easing: 'easeOutCubic',
                update: function(anim) {
                    viralityScore.textContent = Math.round(anim.animatables[0].target.innerHTML) + '%';
                }
            });

            anime({
                targets: processingTime,
                innerHTML: [parseInt(processingTime.textContent), currentTime],
                duration: 800,
                round: 1,
                easing: 'easeOutCubic',
                update: function(anim) {
                    processingTime.textContent = Math.round(anim.animatables[0].target.innerHTML) + 's';
                }
            });

            await new Promise(resolve => setTimeout(resolve, 1200));
        }
    }

    generateClips() {
        const platform = document.getElementById('platform-select').value;
        const duration = document.getElementById('duration-slider').value;
        
        // Mock clip data
        const clipTitles = [
            'Most Engaging Moment',
            'Key Insight Highlight',
            'Viral Worthy Clip',
            'Best Reaction',
            'Important Point',
            'Funny Moment'
        ];

        const clipDurations = ['15s', '30s', '45s', '60s'];
        const viralityScores = ['85%', '92%', '78%', '88%', '95%', '82%'];

        this.generatedClips = [];
        const numClips = Math.floor(Math.random() * 3) + 3;

        for (let i = 0; i < numClips; i++) {
            this.generatedClips.push({
                id: i + 1,
                title: clipTitles[Math.floor(Math.random() * clipTitles.length)],
                duration: clipDurations[Math.floor(Math.random() * clipDurations.length)],
                virality: viralityScores[Math.floor(Math.random() * viralityScores.length)],
                thumbnail: this.generateThumbnail(),
                platform: platform
            });
        }
    }

    generateThumbnail() {
        // Generate a random color for the thumbnail background
        const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        // Create a simple SVG thumbnail
        const svg = `
            <svg width="300" height="200" xmlns="http://www.w3.org/2000/svg">
                <rect width="300" height="200" fill="${color}"/>
                <rect x="50" y="50" width="200" height="100" fill="rgba(255,255,255,0.2)" rx="10"/>
                <circle cx="150" cy="100" r="30" fill="rgba(255,255,255,0.3)"/>
                <polygon points="140,85 140,115 165,100" fill="white"/>
                <text x="150" y="180" text-anchor="middle" fill="white" font-size="14" font-family="Arial">AI Generated Clip</text>
            </svg>
        `;
        
        return 'data:image/svg+xml;base64,' + btoa(svg);
    }

    showResults() {
        document.getElementById('processing-section').classList.add('hidden');
        document.getElementById('results-section').classList.remove('hidden');
        
        this.renderClipsGrid();
        
        // Animate results section
        anime({
            targets: '#results-section',
            opacity: [0, 1],
            translateY: [50, 0],
            duration: 800,
            easing: 'easeOutCubic'
        });
    }

    renderClipsGrid() {
        const clipsGrid = document.getElementById('clips-grid');
        clipsGrid.innerHTML = '';

        this.generatedClips.forEach((clip, index) => {
            const clipCard = document.createElement('div');
            clipCard.className = 'clip-card glass-card rounded-2xl p-6 text-center';
            clipCard.innerHTML = `
                <div class="relative mb-4">
                    <img src="${clip.thumbnail}" alt="${clip.title}" class="w-full h-40 object-cover rounded-lg">
                    <div class="absolute top-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-sm">
                        ${clip.duration}
                    </div>
                </div>
                <h3 class="text-lg font-bold mb-2 text-white">${clip.title}</h3>
                <div class="flex justify-between items-center mb-4">
                    <span class="text-sm text-gray-400">Virality Score:</span>
                    <span class="text-sm font-semibold text-green-400">${clip.virality}</span>
                </div>
                <div class="flex space-x-2">
                    <button onclick="shortifyAI.previewClip(${clip.id})" class="flex-1 px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-white text-sm transition-colors">
                        Preview
                    </button>
                    <button onclick="shortifyAI.downloadClip(${clip.id})" class="flex-1 px-4 py-2 bg-blue-500 hover:bg-blue-600 rounded-lg text-white text-sm transition-colors">
                        Download
                    </button>
                </div>
            `;
            
            clipsGrid.appendChild(clipCard);
            
            // Animate clip card appearance
            anime({
                targets: clipCard,
                opacity: [0, 1],
                translateY: [30, 0],
                duration: 600,
                delay: index * 100,
                easing: 'easeOutCubic'
            });
        });
    }

    previewClip(clipId) {
        const clip = this.generatedClips.find(c => c.id === clipId);
        if (clip) {
            this.showNotification(`Previewing: ${clip.title}`, 'info');
            // In a real app, this would open a video player
        }
    }

    downloadClip(clipId) {
        const clip = this.generatedClips.find(c => c.id === clipId);
        if (clip) {
            this.showNotification(`Downloading: ${clip.title}`, 'success');
            // In a real app, this would trigger an actual file download
            this.simulateDownload(clip.title);
        }
    }

    handleBatchDownload() {
        if (this.generatedClips.length === 0) return;
        
        this.showNotification(`Downloading ${this.generatedClips.length} clips...`, 'success');
        // In a real app, this would create a ZIP file with all clips
        this.simulateDownload('ShortifyAI_Clips_Batch');
    }

    simulateDownload(filename) {
        // Create a temporary download link
        const link = document.createElement('a');
        link.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(`This is a simulated download for ${filename}`);
        link.download = filename + '.txt';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    resetInterface() {
        document.getElementById('results-section').classList.add('hidden');
        document.getElementById('processing-section').classList.add('hidden');
        document.querySelector('.glass-card').style.display = 'block';
        document.getElementById('youtube-url').value = '';
        
        // Reset counters
        document.getElementById('clips-found').textContent = '0';
        document.getElementById('virality-score').textContent = '0%';
        document.getElementById('processing-time').textContent = '0s';
        
        // Reset progress bar
        document.getElementById('progress-bar').style.width = '0%';
        
        this.generatedClips = [];
        
        // Animate interface reset
        anime({
            targets: '.glass-card',
            opacity: [0, 1],
            translateY: [30, 0],
            duration: 600,
            easing: 'easeOutCubic'
        });
    }

    initAnimations() {
        // Animate elements on scroll
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    
                    if (element.classList.contains('feature-grid')) {
                        anime({
                            targets: element.children,
                            opacity: [0, 1],
                            translateY: [30, 0],
                            duration: 600,
                            delay: anime.stagger(100),
                            easing: 'easeOutCubic'
                        });
                    } else {
                        anime({
                            targets: element,
                            opacity: [0, 1],
                            translateY: [30, 0],
                            duration: 600,
                            easing: 'easeOutCubic'
                        });
                    }
                    
                    observer.unobserve(element);
                }
            });
        }, observerOptions);

        // Observe elements for animation
        document.querySelectorAll('section, .feature-grid, .glass-card').forEach(el => {
            el.style.opacity = '0';
            observer.observe(el);
        });
    }

    initStatsCounter() {
        const counters = document.querySelectorAll('.stats-counter');
        
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = parseInt(counter.dataset.target);
                    
                    anime({
                        targets: counter,
                        innerHTML: [0, target],
                        duration: 2000,
                        round: 1,
                        easing: 'easeOutCubic',
                        update: function(anim) {
                            const value = Math.round(anim.animatables[0].target.innerHTML);
                            if (counter.dataset.target === '98') {
                                counter.textContent = value + '%';
                            } else if (counter.dataset.target === '12') {
                                counter.textContent = value + 'h';
                            } else {
                                counter.textContent = value.toLocaleString();
                            }
                        }
                    });
                    
                    counterObserver.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => {
            counterObserver.observe(counter);
        });
    }

    toggleMobileMenu() {
        // Simple mobile menu toggle - in a real app, this would show/hide a menu
        this.showNotification('Mobile menu functionality would be implemented here', 'info');
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `fixed top-20 right-4 z-50 px-6 py-3 rounded-lg text-white font-medium transform translate-x-full transition-transform duration-300`;
        
        // Set color based on type
        switch (type) {
            case 'success':
                notification.classList.add('bg-green-500');
                break;
            case 'error':
                notification.classList.add('bg-red-500');
                break;
            case 'info':
            default:
                notification.classList.add('bg-blue-500');
                break;
        }
        
        notification.textContent = message;
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.classList.remove('translate-x-full');
        }, 100);
        
        // Animate out and remove
        setTimeout(() => {
            notification.classList.add('translate-x-full');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
}

// Initialize the application
const shortifyAI = new ShortifyAI();

// Add some additional interactive effects
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to platform icons
    const platformIcons = document.querySelectorAll('.platform-icon');
    platformIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            anime({
                targets: this,
                scale: 1.1,
                rotate: '5deg',
                duration: 300,
                easing: 'easeOutCubic'
            });
        });
        
        icon.addEventListener('mouseleave', function() {
            anime({
                targets: this,
                scale: 1,
                rotate: '0deg',
                duration: 300,
                easing: 'easeOutCubic'
            });
        });
    });

    // Add parallax effect to hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const parallax = document.querySelector('.gradient-mesh');
        if (parallax) {
            const speed = scrolled * 0.5;
            parallax.style.transform = `translateY(${speed}px)`;
        }
    });

    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});