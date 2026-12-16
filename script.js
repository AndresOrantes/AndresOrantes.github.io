(() => {
    'use strict';

    // =========================================================================
    // 0. Hero Precision Dial Astrolabe Backdrop
    // =========================================================================
    const heroDialSvg = document.getElementById('heroDialSvg');
    if (heroDialSvg) {
        const ticks = [];
        for (let i = 0; i < 48; i++) {
            const deg = i * 7.5;
            const isMajor = i % 4 === 0;
            const rad = ((deg - 90) * Math.PI) / 180;
            const rOuter = 385;
            const rInner = isMajor ? 366 : 377;
            const x1 = (720 + Math.cos(rad) * rInner).toFixed(1);
            const y1 = (450 + Math.sin(rad) * rInner).toFixed(1);
            const x2 = (720 + Math.cos(rad) * rOuter).toFixed(1);
            const y2 = (450 + Math.sin(rad) * rOuter).toFixed(1);
            ticks.push(
                `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${isMajor ? '#e4b844' : '#74a8ca'}" stroke-width="${isMajor ? 1.6 : 0.9}" stroke-opacity="${isMajor ? 0.28 : 0.14}" />`
            );
        }

        heroDialSvg.innerHTML = `
            <g class="hero-dial-orbit">
                <circle cx="720" cy="450" r="385" fill="none" stroke="#74a8ca" stroke-width="1.1" stroke-opacity="0.16" />
                <circle cx="720" cy="450" r="320" fill="none" stroke="#e4b844" stroke-width="0.9" stroke-opacity="0.13" stroke-dasharray="5 14" />
                <circle cx="720" cy="450" r="455" fill="none" stroke="#74a8ca" stroke-width="0.8" stroke-opacity="0.08" />
                ${ticks.join('')}
            </g>
            <line x1="0" y1="450" x2="290" y2="450" stroke="#74a8ca" stroke-width="1" stroke-opacity="0.18" />
            <line x1="1150" y1="450" x2="1440" y2="450" stroke="#74a8ca" stroke-width="1" stroke-opacity="0.18" />
        `;
    }

    // =========================================================================
    // 1. Mobile Navigation Drawer & Active Nav Scrollspy
    // =========================================================================
    const menuToggleBtn = document.getElementById('menuToggleBtn');
    const mobileNavDrawer = document.getElementById('mobileNavDrawer');

    if (menuToggleBtn && mobileNavDrawer) {
        menuToggleBtn.addEventListener('click', () => {
            const isOpen = mobileNavDrawer.classList.toggle('is-open');
            menuToggleBtn.setAttribute('aria-expanded', String(isOpen));
        });

        mobileNavDrawer.querySelectorAll('.mobile-nav-link').forEach((link) => {
            link.addEventListener('click', () => {
                mobileNavDrawer.classList.remove('is-open');
                menuToggleBtn.setAttribute('aria-expanded', 'false');
            });
        });
    }

    const navItems = Array.from(document.querySelectorAll('.nav-item'));
    const observedSections = ['about', 'skills', 'experience', 'projects', 'education', 'continuined', 'contact']
        .map((id) => document.getElementById(id))
        .filter(Boolean);

    if ('IntersectionObserver' in window && observedSections.length > 0) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const activeId = entry.target.id;
                        navItems.forEach((link) => {
                            link.classList.toggle('is-active', link.dataset.nav === activeId);
                        });
                    }
                });
            },
            { rootMargin: '-30% 0px -55% 0px', threshold: 0.05 }
        );

        observedSections.forEach((sec) => observer.observe(sec));
    }

    // =========================================================================
    // 2. Skills & Languages — Open Ghost Field (Category + Sub-Focus + Level + Show More)
    // =========================================================================
    const skillsFilterBar = document.getElementById('skillsFilterBar');
    const skillsFocusLegend = document.getElementById('skillsFocusLegend');
    const skillsLevelLegend = document.getElementById('skillsLevelLegend');
    const ghostChips = Array.from(document.querySelectorAll('#skillsGhostField .ghost-chip'));
    const skillsEmptyEl = document.getElementById('skillsEmpty');
    const resetSkillsFiltersBtn = document.getElementById('resetSkillsFiltersBtn');
    const skillsMoreWrap = document.getElementById('skillsMoreWrap');
    const seeMoreSkillsBtn = document.getElementById('seeMoreSkillsBtn');
    const seeMoreSkillsLabel = document.getElementById('seeMoreSkillsLabel');

    let activeSkillCat = 'all';
    let activeSkillFocus = 'all';
    let activeSkillLevel = 'all';
    let showingAllSkills = false;

    if (skillsFilterBar && ghostChips.length > 0) {
        const skillTabs = Array.from(skillsFilterBar.querySelectorAll('[data-skill-filter]'));
        const focusBtns = skillsFocusLegend
            ? Array.from(skillsFocusLegend.querySelectorAll('[data-skill-focus-filter]'))
            : [];
        const levelBtns = skillsLevelLegend
            ? Array.from(skillsLevelLegend.querySelectorAll('[data-skill-level-filter]'))
            : [];

        function updateSkillsUI(animate) {
            const matching = ghostChips.filter((chip) => {
                const matchCat = activeSkillCat === 'all' || chip.dataset.skillCat === activeSkillCat;
                const matchFocus = activeSkillFocus === 'all' || chip.dataset.skillFocus === activeSkillFocus;
                const matchLevel = activeSkillLevel === 'all' || chip.dataset.skillLevel === activeSkillLevel;
                return matchCat && matchFocus && matchLevel;
            });

            const isUnfiltered =
                activeSkillCat === 'all' &&
                activeSkillFocus === 'all' &&
                activeSkillLevel === 'all';

            let visibleChips = matching;
            if (isUnfiltered && !showingAllSkills) {
                const featured = matching.filter((chip) => chip.dataset.featured === 'true');
                if (featured.length > 0 && featured.length < matching.length) {
                    visibleChips = featured;
                }
            }

            const visibleSet = new Set(visibleChips);

            skillTabs.forEach((tab) => {
                const isActive = tab.dataset.skillFilter === activeSkillCat;
                tab.classList.toggle('is-active', isActive);
                tab.setAttribute('aria-selected', String(isActive));
            });

            focusBtns.forEach((btn) => {
                const isActive = btn.dataset.skillFocusFilter === activeSkillFocus;
                btn.classList.toggle('is-active', isActive);
                btn.setAttribute('aria-pressed', String(isActive));
            });

            levelBtns.forEach((btn) => {
                const isActive = btn.dataset.skillLevelFilter === activeSkillLevel;
                btn.classList.toggle('is-active', isActive);
                btn.setAttribute('aria-pressed', String(isActive));
            });

            ghostChips.forEach((chip) => {
                const show = visibleSet.has(chip);
                chip.classList.toggle('is-hidden', !show);
                if (show && animate) {
                    chip.classList.remove('is-revealing');
                    void chip.offsetWidth;
                    chip.classList.add('is-revealing');
                }
            });

            if (skillsEmptyEl) {
                skillsEmptyEl.hidden = matching.length > 0;
            }

            if (skillsMoreWrap && seeMoreSkillsBtn && seeMoreSkillsLabel) {
                const featuredCount = matching.filter((c) => c.dataset.featured === 'true').length;
                const canCollapse = isUnfiltered && featuredCount > 0 && featuredCount < matching.length;
                if (canCollapse) {
                    skillsMoreWrap.hidden = false;
                    seeMoreSkillsBtn.classList.toggle('is-expanded', showingAllSkills);
                    seeMoreSkillsLabel.textContent = showingAllSkills
                        ? 'Show Fewer Skills'
                        : 'Show More Skills';
                } else {
                    skillsMoreWrap.hidden = true;
                }
            }
        }

        skillTabs.forEach((tab) => {
            tab.addEventListener('click', () => {
                activeSkillCat = tab.dataset.skillFilter || 'all';
                if (activeSkillCat === 'all') showingAllSkills = false;
                updateSkillsUI(true);
            });
        });

        focusBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const target = btn.dataset.skillFocusFilter || 'all';
                activeSkillFocus = activeSkillFocus === target ? 'all' : target;
                updateSkillsUI(true);
            });
        });

        levelBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const target = btn.dataset.skillLevelFilter || 'all';
                activeSkillLevel = activeSkillLevel === target ? 'all' : target;
                updateSkillsUI(true);
            });
        });

        if (seeMoreSkillsBtn) {
            seeMoreSkillsBtn.addEventListener('click', () => {
                showingAllSkills = !showingAllSkills;
                updateSkillsUI(true);
            });
        }

        if (resetSkillsFiltersBtn) {
            resetSkillsFiltersBtn.addEventListener('click', () => {
                activeSkillCat = 'all';
                activeSkillFocus = 'all';
                activeSkillLevel = 'all';
                showingAllSkills = false;
                updateSkillsUI(true);
            });
        }

        updateSkillsUI(false);
    }

    // =========================================================================
    // 3. Projects Section — See All Toggle & Glassmorphic Geometric Modal
    // =========================================================================
    const projectCards = Array.from(document.querySelectorAll('.project-card'));
    const hiddenProjects = projectCards.filter((card) => card.classList.contains('hidden-project'));
    const seeMoreProjectsBtn = document.getElementById('seeMoreProjectsBtn');
    const seeMoreProjectsLabel = document.getElementById('seeMoreProjectsLabel');
    let showingAllProjects = false;

    if (seeMoreProjectsBtn) {
        const featuredCount = projectCards.length - hiddenProjects.length;
        if (hiddenProjects.length === 0) {
            seeMoreProjectsBtn.parentElement.hidden = true;
        } else {
            seeMoreProjectsLabel.textContent = `See All Projects (${projectCards.length})`;
            seeMoreProjectsBtn.addEventListener('click', () => {
                showingAllProjects = !showingAllProjects;
                hiddenProjects.forEach((card) => {
                    card.classList.toggle('hidden-project', !showingAllProjects);
                });
                seeMoreProjectsBtn.classList.toggle('is-expanded', showingAllProjects);
                seeMoreProjectsLabel.textContent = showingAllProjects
                    ? `Show Featured Projects (${featuredCount})`
                    : `See All Projects (${projectCards.length})`;
            });
        }
    }

    const modal = document.getElementById('projectModal');
    const modalFrame = document.getElementById('modalFrame');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const prevProjectBtn = document.getElementById('prevProjectBtn');
    const nextProjectBtn = document.getElementById('nextProjectBtn');
    const modalCategoryTop = document.getElementById('modalCategoryTop');
    const modalStatusBadge = document.getElementById('modalStatusBadge');
    const modalIcon = document.getElementById('modalIcon');
    const modalCategory = document.getElementById('modalCategory');
    const modalTechStack = document.getElementById('modalTechStack');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalActionArea = document.getElementById('modalActionArea');

    let activeProjectIdx = 0;
    let isClosingModal = false;
    let lastFocusedCard = null;

    function populateModal(idx) {
        const card = projectCards[idx];
        if (!card) return;
        activeProjectIdx = idx;

        const title = card.dataset.title || '';
        const category = card.dataset.category || '';
        const status = card.dataset.status || '';
        const iconClass = card.dataset.icon || 'fa-solid fa-code';
        const repoUrl = card.dataset.repo || '';
        const isPrivate = card.dataset.private === 'true';
        const stackItems = (card.dataset.stack || '')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);

        modalCategoryTop.textContent = category;
        modalCategory.textContent = category;
        modalTitle.textContent = title;
        modalIcon.className = iconClass;

        if (status) {
            modalStatusBadge.textContent = status;
            modalStatusBadge.hidden = false;
        } else {
            modalStatusBadge.hidden = true;
        }

        const detailsEl = card.querySelector('.project-details');
        modalDescription.innerHTML = detailsEl ? detailsEl.innerHTML : '';

        modalTechStack.innerHTML = '';
        stackItems.forEach((tag) => {
            const span = document.createElement('span');
            span.className = 'tech-chip';
            span.textContent = tag;
            modalTechStack.appendChild(span);
        });

        modalActionArea.innerHTML = '';
        if (isPrivate) {
            const ndaBadge = document.createElement('span');
            ndaBadge.className = 'modal-nda-badge';
            ndaBadge.innerHTML = '<i class="fa-solid fa-lock" aria-hidden="true"></i> Private Repository (NDA)';
            modalActionArea.appendChild(ndaBadge);
        } else if (repoUrl) {
            const repoLink = document.createElement('a');
            repoLink.className = 'btn btn--compact';
            repoLink.href = repoUrl;
            repoLink.target = '_blank';
            repoLink.rel = 'noopener noreferrer';
            repoLink.innerHTML = 'GitHub Repository <span aria-hidden="true">&#8599;</span>';
            modalActionArea.appendChild(repoLink);
        }
    }

    function replayUnmaskAnimation() {
        modalFrame.classList.remove('is-unmasking');
        void modalFrame.offsetWidth;
        modalFrame.classList.add('is-unmasking');
    }

    function openProjectModal(idx) {
        if (!modal || isClosingModal) return;
        lastFocusedCard = projectCards[idx] || null;
        populateModal(idx);
        modal.classList.remove('is-closing');
        modal.classList.add('is-open');
        replayUnmaskAnimation();
        document.body.style.overflow = 'hidden';
        if (closeModalBtn) closeModalBtn.focus();
    }

    function closeProjectModal() {
        if (!modal || !modal.classList.contains('is-open') || isClosingModal) return;
        isClosingModal = true;
        modalFrame.classList.remove('is-unmasking');
        modal.classList.remove('is-open');
        modal.classList.add('is-closing');
        window.setTimeout(() => {
            modal.classList.remove('is-closing');
            document.body.style.overflow = '';
            isClosingModal = false;
            if (lastFocusedCard) lastFocusedCard.focus();
        }, 155);
    }

    projectCards.forEach((card, idx) => {
        card.addEventListener('click', () => openProjectModal(idx));
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openProjectModal(idx);
            }
        });
    });

    if (closeModalBtn) closeModalBtn.addEventListener('click', closeProjectModal);
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeProjectModal();
        });
    }

    if (prevProjectBtn) {
        prevProjectBtn.addEventListener('click', () => {
            const prevIdx = (activeProjectIdx - 1 + projectCards.length) % projectCards.length;
            populateModal(prevIdx);
            replayUnmaskAnimation();
        });
    }

    if (nextProjectBtn) {
        nextProjectBtn.addEventListener('click', () => {
            const nextIdx = (activeProjectIdx + 1) % projectCards.length;
            populateModal(nextIdx);
            replayUnmaskAnimation();
        });
    }

    document.addEventListener('keydown', (e) => {
        if (modal && modal.classList.contains('is-open')) {
            if (e.key === 'Escape') closeProjectModal();
            else if (e.key === 'ArrowLeft' && prevProjectBtn) prevProjectBtn.click();
            else if (e.key === 'ArrowRight' && nextProjectBtn) nextProjectBtn.click();
        } else if (e.key === 'Escape' && mobileNavDrawer && mobileNavDrawer.classList.contains('is-open')) {
            mobileNavDrawer.classList.remove('is-open');
            if (menuToggleBtn) menuToggleBtn.setAttribute('aria-expanded', 'false');
        }
    });

    // =========================================================================
    // 3. Continuing Education — Auto Type & Skill Filters + Inline Courses + See More
    // =========================================================================
    const CERT_INITIAL_LIMIT = 3;
    const certCells = Array.from(document.querySelectorAll('#continuingEdGrid .wire-cell'));
    const certTypeFiltersEl = document.getElementById('certTypeFilters');
    const certSkillFiltersEl = document.getElementById('certSkillFilters');
    const certEmptyEl = document.getElementById('continuingEdEmpty');
    const certMoreWrapEl = document.getElementById('continuingEdMoreWrap');
    const seeMoreCertsBtn = document.getElementById('seeMoreCertsBtn');
    const seeMoreCertsLabel = document.getElementById('seeMoreCertsLabel');
    const resetCertFiltersBtn = document.getElementById('resetCertFiltersBtn');

    let activeCertType = 'all';
    let activeCertSkill = 'all';
    let showingAllCerts = false;

    if (certCells.length > 0 && certTypeFiltersEl && certSkillFiltersEl) {
        // Parse skills from each card's data-skills attribute
        const allSkillsSet = new Set();
        certCells.forEach((cell) => {
            const skills = (cell.dataset.skills || '')
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean);
            cell._skills = skills;
            skills.forEach((sk) => allSkillsSet.add(sk));

            // Wire inline "+ N Courses/Workshops" toggle if present
            const toggleBtn = cell.querySelector('.wire-toggle');
            const courseLinks = cell.querySelectorAll('.wire-course-list li');
            if (toggleBtn && courseLinks.length > 0) {
                const itemLabel = toggleBtn.dataset.label || 'Courses';
                toggleBtn.textContent = `+ ${courseLinks.length} ${itemLabel}`;
                toggleBtn.addEventListener('click', () => {
                    const isOpen = cell.classList.toggle('is-open');
                    toggleBtn.setAttribute('aria-expanded', String(isOpen));
                    toggleBtn.textContent = isOpen
                        ? `− Hide ${itemLabel}`
                        : `+ ${courseLinks.length} ${itemLabel}`;
                });
            }
        });

        const allSkills = Array.from(allSkillsSet);

        function renderCardSkillButtons() {
            certCells.forEach((cell) => {
                const container = cell.querySelector('.wire-skills');
                if (!container) return;
                container.innerHTML = '';
                cell._skills.forEach((skill) => {
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = 'wire-skill-btn' + (activeCertSkill === skill ? ' is-active' : '');
                    btn.textContent = skill;
                    btn.addEventListener('click', () => {
                        activeCertSkill = activeCertSkill === skill ? 'all' : skill;
                        showingAllCerts = false;
                        updateCertUI();
                    });
                    container.appendChild(btn);
                });
            });
        }

        function renderCertFilterBars() {
            const counts = {
                all: certCells.length,
                track: certCells.filter((c) => c.dataset.type === 'track').length,
                course: certCells.filter((c) => c.dataset.type === 'course').length,
                cert: certCells.filter((c) => c.dataset.type === 'cert').length
            };

            const typeDefs = [
                { key: 'all', label: `All (${counts.all})` },
                { key: 'cert', label: `Certifications (${counts.cert})` },
                { key: 'track', label: `Tracks (${counts.track})` },
                { key: 'course', label: `Courses (${counts.course})` }
            ];

            certTypeFiltersEl.innerHTML = '';
            typeDefs.forEach(({ key, label }) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'filter-pill' + (activeCertType === key ? ' is-active' : '');
                btn.textContent = label;
                btn.addEventListener('click', () => {
                    activeCertType = key;
                    showingAllCerts = false;
                    updateCertUI();
                });
                certTypeFiltersEl.appendChild(btn);
            });

            certSkillFiltersEl.innerHTML = '';
            ['all', ...allSkills].forEach((skill) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'skill-pill' + (activeCertSkill === skill ? ' is-active' : '');
                btn.textContent = skill === 'all' ? 'All Skills' : skill;
                btn.addEventListener('click', () => {
                    activeCertSkill = skill;
                    showingAllCerts = false;
                    updateCertUI();
                });
                certSkillFiltersEl.appendChild(btn);
            });
        }

        function applyCertVisibility() {
            const matching = certCells.filter((cell) => {
                const matchType = activeCertType === 'all' || cell.dataset.type === activeCertType;
                const matchSkill = activeCertSkill === 'all' || cell._skills.includes(activeCertSkill);
                return matchType && matchSkill;
            });

            const visibleSet = new Set(
                showingAllCerts ? matching : matching.slice(0, CERT_INITIAL_LIMIT)
            );

            certCells.forEach((cell) => {
                cell.classList.toggle('is-hidden', !visibleSet.has(cell));
            });

            if (certEmptyEl) {
                certEmptyEl.hidden = matching.length > 0;
            }

            if (certMoreWrapEl && seeMoreCertsBtn && seeMoreCertsLabel) {
                if (matching.length > CERT_INITIAL_LIMIT) {
                    certMoreWrapEl.hidden = false;
                    const remaining = matching.length - CERT_INITIAL_LIMIT;
                    seeMoreCertsBtn.classList.toggle('is-expanded', showingAllCerts);
                    seeMoreCertsLabel.textContent = showingAllCerts
                        ? `Show Fewer (${CERT_INITIAL_LIMIT})`
                        : `See More Credentials (+${remaining})`;
                } else {
                    certMoreWrapEl.hidden = true;
                }
            }
        }

        function updateCertUI() {
            renderCertFilterBars();
            renderCardSkillButtons();
            applyCertVisibility();
        }

        if (seeMoreCertsBtn) {
            seeMoreCertsBtn.addEventListener('click', () => {
                showingAllCerts = !showingAllCerts;
                applyCertVisibility();
            });
        }

        if (resetCertFiltersBtn) {
            resetCertFiltersBtn.addEventListener('click', () => {
                activeCertType = 'all';
                activeCertSkill = 'all';
                showingAllCerts = false;
                updateCertUI();
            });
        }

        updateCertUI();
    }
})();
