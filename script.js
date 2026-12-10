
tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        en: ['"Plus Jakarta Sans"', 'sans-serif'],
                    },
                    colors: {
                        base: '#08090d',
                        surface: '#11131a',
                        accent: '#38bdf8',
                    }
                }
   }
}
// ==========================================
        // 1. Projects Data (Edit your projects directly here)
        // ==========================================
        const defaultPreviews = {
            ai: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=80',
            store: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
            studio: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1000&q=80',
            cms: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80'
        };

        const projectsData = [
            {
                id: 1,
                category: 'fullstack',
                title: 'Digital Products',
                desc: 'Digino is a modern, responsive digital products e-commerce platform built with Django, featuring user authentication, product management, shopping cart, and digital downloads.',
                tags: ['Python', 'Django', 'JavaScript', 'HTML/CSS'],
                icon: 'ph-storefront',
                image: 'products.png',
                demoUrl: 'https://digital-products2.onrender.com/',
                codeUrl: 'https://github.com/Yasin-sh01/Digital-Products.git'
            },
            {
                id: 2,
                category: 'fullstack',
                title: 'Nexa-AI',
                desc: 'Nexa Studio is an AI chat platform built with Django, bringing multiple AI models together in one place with user accounts, email verification, and chat history.',
                tags: ['Django', 'Python', 'HTML/CSS', 'JS', 'API'],
                icon: 'ph-sparkle',
                image: 'Nexa.png',
                demoUrl: 'https://packages-ai-3.onrender.com/',
                codeUrl: 'https://github.com/Yasin-sh01/Packages-AI.git'
            },
            {
                id: 3,
                category: 'fullstack',
                title: 'morrow(Shop)',
                desc: 'A modern Amazon-style e-commerce platform featuring AI-powered translations in six languages, delivering a seamless multilingual shopping experience worldwide.',
                tags: ['Django', 'Python', 'HTML/CSS', 'JS', 'API'],
                icon: 'ph-storefront',
                image: 'phone.jpg',
                demoUrl: 'https://shop-2-neoo.onrender.com/',
                codeUrl: 'https://github.com/Yasin-sh01/Shop.git'
            },
            {
                id: 4,
                category: 'static',
                title: 'ATELIER NOIR',
                desc: 'A modern, RTL e-commerce frontend for apparel (**ATELIER NOIR**) featuring an interactive clothing rack menu, pendulum hover animations, multi-layered garment vector graphics, and all essential online store pages.',
                tags: ['HTML/CSS', 'JS'],
                icon: 'ph-storefront',
                image: 'online shop.png',
                demoUrl: 'https://yasin-sh01.github.io/online-shop-static/',
                codeUrl: 'https://github.com/Yasin-sh01/online-shop-static.git'
            },
            
        ];

        // ==========================================
        // 2. Render Project Cards & Category Filters
        // ==========================================
        let currentFilter = 'all';
        const gridEl = document.getElementById('projects-grid');

        function renderProjects(filter = 'all') {
            currentFilter = filter;
            gridEl.innerHTML = '';

            const filtered = filter === 'all'
                ? projectsData
                : projectsData.filter(p => p.category === filter);

            filtered.forEach(proj => {
                const catLabel = proj.category === 'fullstack' ? 'Full-Stack' : 'UI / Web';
                const previewImg = proj.image || defaultPreviews.ai;

                const card = document.createElement('article');
                card.className = 'minimal-card rounded-3xl overflow-hidden flex flex-col justify-between group';

                card.innerHTML = `
                    <div>
                        <div onclick="openPreviewModal(${proj.id})" class="relative w-full aspect-[16/9] overflow-hidden bg-surface border-b border-white/[0.06] cursor-pointer">
                            <img src="${previewImg}"
                                 onerror="this.src='${defaultPreviews.ai}'"
                                 alt="${proj.title}"
                                 class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
                            <div class="absolute top-3 start-3">
                                <span class="px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/10 text-[11px] font-semibold text-slate-200">${catLabel}</span>
                            </div>
                        </div>

                        <div class="p-6">
                            <div class="flex items-start justify-between gap-4 mb-3">
                                <div class="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-sky-400 text-lg shrink-0">
                                    <i class="ph ${proj.icon}"></i>
                                </div>
                                <div class="flex items-center gap-2">
                                    <a href="${proj.codeUrl}" target="_blank" rel="noopener noreferrer" aria-label="Source Code" title="Source Code" class="w-8 h-8 rounded-full bg-white/[0.04] hover:bg-white/15 text-slate-300 hover:text-white flex items-center justify-center transition">
                                        <i class="ph ph-github-logo text-base"></i>
                                    </a>
                                    <a href="${proj.demoUrl}" target="_blank" rel="noopener noreferrer" aria-label="Visit Live Website" title="Visit Live Website" class="w-8 h-8 rounded-full bg-white/[0.04] hover:bg-white/15 text-slate-300 hover:text-white flex items-center justify-center transition">
                                        <i class="ph ph-arrow-up-right text-sm"></i>
                                    </a>
                                </div>
                            </div>

                            <h3 class="text-lg font-bold text-white mb-2 group-hover:text-sky-300 transition-colors">${proj.title}</h3>
                            <p class="text-xs sm:text-sm text-slate-400 leading-relaxed">${proj.desc}</p>
                        </div>
                    </div>

                    <div class="px-6 pb-6">
                        <div class="flex items-center justify-between gap-3 pt-4 border-t border-white/[0.06]">
                            <div class="flex flex-wrap gap-1.5">
                                ${proj.tags.map(tag => `<span class="px-2.5 py-0.5 rounded-md bg-white/[0.04] text-[11px] font-medium text-slate-300">${tag}</span>`).join('')}
                            </div>
                            <button type="button" onclick="openPreviewModal(${proj.id})" class="text-xs font-semibold text-sky-400 hover:text-sky-300 shrink-0 transition">
                                Details
                            </button>
                        </div>
                    </div>
                `;
                gridEl.appendChild(card);
            });
        }

        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter-btn').forEach(b => {
                    b.classList.remove('active', 'bg-white', 'text-base');
                    b.classList.add('text-slate-400');
                });
                btn.classList.add('active', 'bg-white', 'text-base');
                btn.classList.remove('text-slate-400');
                renderProjects(btn.getAttribute('data-filter'));
            });
        });

        // ==========================================
        // 3. Project Details Modal
        // ==========================================
        const previewModal = document.getElementById('preview-modal');

        function openPreviewModal(id) {
            const proj = projectsData.find(p => p.id === id);
            if (!proj) return;
            const previewImg = proj.image || defaultPreviews.ai;

            document.getElementById('modal-content').innerHTML = `
                <div class="w-full aspect-[16/9] rounded-2xl overflow-hidden bg-surface border border-white/10 mt-2">
                    <img src="${previewImg}" onerror="this.src='${defaultPreviews.ai}'" alt="${proj.title}" class="w-full h-full object-cover">
                </div>
                <div class="flex items-center gap-3 pt-1">
                    <div class="w-10 h-10 rounded-xl bg-sky-400/10 border border-sky-400/20 flex items-center justify-center text-sky-400 text-xl shrink-0">
                        <i class="ph ${proj.icon}"></i>
                    </div>
                    <h3 class="text-xl font-bold text-white">${proj.title}</h3>
                </div>
                <p class="text-sm text-slate-400 leading-relaxed">${proj.desc}</p>
                <div class="flex flex-wrap gap-1.5 pt-1">
                    ${proj.tags.map(tag => `<span class="px-3 py-1 rounded-lg bg-white/[0.04] text-xs text-slate-300">${tag}</span>`).join('')}
                </div>
                <div class="flex items-center gap-3 pt-3">
                    <a href="${proj.demoUrl}" target="_blank" rel="noopener noreferrer" class="flex-1 py-2.5 px-4 rounded-xl bg-white text-base font-bold text-xs text-center hover:bg-slate-200 transition">
                        Visit Live Website
                    </a>
                    <a href="${proj.codeUrl}" target="_blank" rel="noopener noreferrer" class="py-2.5 px-4 rounded-xl minimal-card text-white font-semibold text-xs hover:border-white/30 transition inline-flex items-center gap-1.5">
                        <i class="ph ph-github-logo text-sm"></i>
                        <span>Source Code</span>
                    </a>
                </div>
            `;
            previewModal.classList.remove('hidden');
            previewModal.classList.add('flex');
        }

        function closePreviewModal() {
            previewModal.classList.add('hidden');
            previewModal.classList.remove('flex');
        }

        previewModal.addEventListener('click', (e) => {
            if (e.target === previewModal) {
                closePreviewModal();
            }
        });

        // ==========================================
        // 4. Typing Animation & Scroll Reveal
        // ==========================================
        const roles = [
            'Python & Django Developer',
            'UI/UX Designer',
            'AI & Web Solutions Engineer',
            'Frontend Web Developer'
        ];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        const typingEl = document.getElementById('typing-text');

        function typeLoop() {
            const current = roles[roleIndex % roles.length];

            if (isDeleting) {
                typingEl.textContent = current.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingEl.textContent = current.substring(0, charIndex + 1);
                charIndex++;
            }

            let delay = isDeleting ? 40 : 75;
            if (!isDeleting && charIndex === current.length) {
                delay = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                delay = 350;
            }
            setTimeout(typeLoop, delay);
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) entry.target.classList.add('active');
            });
        }, { threshold: 0.1 });
        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

        // Mobile Menu Toggle
        const mobileBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        mobileBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            mobileMenu.classList.toggle('flex');
        });
        document.querySelectorAll('.mobile-link').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                mobileMenu.classList.remove('flex');
            });
        });

        // Copy Email & Toast
        function copyEmail() {
            const temp = document.createElement('input');
            temp.value = 'azadyasin100@gmail.com';
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            document.body.removeChild(temp);
            showToast('Email copied to clipboard!');
        }

        function showToast(msg) {
            const toast = document.getElementById('toast');
            document.getElementById('toast-message').textContent = msg;
            toast.classList.remove('translate-y-20', 'opacity-0');
            setTimeout(() => toast.classList.add('translate-y-20', 'opacity-0'), 2800);
        }

        window.onload = function() {
            renderProjects('all');
            typeLoop();
};




