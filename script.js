document.addEventListener('DOMContentLoaded', () => {

    /* ===============================
       LUCIDE ICONS
    =============================== */
    if (window.lucide) {
        lucide.createIcons();
    }

    const toggleButton = document.getElementById('read-more-toggle');
    const readLessButton = document.getElementById('read-less-toggle');
    const expandedContent = document.getElementById('expanded-content');

    if (toggleButton && readLessButton && expandedContent) {
        expandedContent.style.maxHeight = '0';
        expandedContent.style.overflow = 'hidden';
        expandedContent.style.transition = 'max-height 0.4s ease-out, opacity 0.4s ease-out';
        expandedContent.style.opacity = '0';

        const toggleReadMore = (e) => {
            e.preventDefault();
            const isExpanded = expandedContent.classList.toggle('is-expanded');

            if (isExpanded) {
                expandedContent.style.maxHeight = expandedContent.scrollHeight + "px";
                expandedContent.style.opacity = '1';
                toggleButton.style.display = 'none';
                readLessButton.style.display = 'inline-block';
            } else {
                expandedContent.style.maxHeight = '0';
                expandedContent.style.opacity = '0';
                toggleButton.style.display = 'inline-block';
                readLessButton.style.display = 'none';
            }
        };

        toggleButton.addEventListener('click', toggleReadMore);
        readLessButton.addEventListener('click', toggleReadMore);
    }

    /* ===============================
       PORTFOLIO FILTER + DETAILS
    =============================== */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    const viewDetailBtns = document.querySelectorAll('.view-detail-btn');
    const detailContents = document.querySelectorAll('.project-detail-content');
    const backToGridBtns = document.querySelectorAll('.back-to-grid-btn');
    const portfolioGrid = document.querySelector('.portfolio-grid');
    const projectDetailsSection = document.querySelector('.project-details-section');

    function hideAllDetails() {
        detailContents.forEach(detail => detail.style.display = 'none');
        if (projectDetailsSection) projectDetailsSection.style.display = 'none';
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            if (location.hash) history.replaceState(null, '', location.pathname + location.search);

            hideAllDetails();
            portfolioGrid.style.display = 'grid';

            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            projectCards.forEach(card => {
                const category = card.dataset.category;
                card.style.display = (filter === 'all' || category === filter) ? 'flex' : 'none';
            });

            document.querySelector('.portfolio-filters')
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    projectCards.forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('.project-link')) return;
            const link = card.querySelector('.view-detail-btn');
            if (link) link.click();
        });
    });

    viewDetailBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const targetDetail = document.getElementById(btn.dataset.projectId);
            if (!targetDetail) return;

            if (location.hash !== '#' + targetDetail.id) history.pushState(null, '', '#' + targetDetail.id);
            hideAllDetails();
            targetDetail.style.display = 'flex';
            projectDetailsSection.style.display = 'block';
            portfolioGrid.style.display = 'none';

            targetDetail.scrollIntoView({ behavior: 'smooth', block: 'start' });
            initCarousel(btn.dataset.projectId);
        });
    });

    backToGridBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            history.replaceState(null, '', location.pathname + location.search);
            hideAllDetails();
            portfolioGrid.style.display = 'grid';
            document.querySelector('.portfolio-filters').scrollIntoView();
        });
    });

    function showLinkedProject() {
        if (!portfolioGrid) return;
        const link = Array.from(viewDetailBtns).find(btn => btn.dataset.projectId === location.hash.slice(1));
        if (link) link.click();
        else {
            hideAllDetails();
            portfolioGrid.style.display = 'grid';
        }
    }
    showLinkedProject();
    window.addEventListener('hashchange', showLinkedProject);

    function initCarousel(projectId) {
        const detail = document.getElementById(projectId);
        const track = detail.querySelector('.carousel-track');
        if (!track || track.dataset.ready) return;
        track.dataset.ready = 'true';
        const count = track.children.length;
        let index = 0;
        function step(by) {
            index = (index + by + count) % count;
            track.style.transform = 'translateX(-' + (index * 100) + '%)';
        }
        detail.querySelector('.prev-btn').addEventListener('click', () => step(-1));
        detail.querySelector('.next-btn').addEventListener('click', () => step(1));
    }

    const form = document.getElementById('comment-form');
    form?.addEventListener('submit', event => {
        event.preventDefault();
        const name = form.elements.namedItem('name').value.trim();
        const comment = form.elements.namedItem('comment').value.trim();
        const status = document.getElementById('status-message');
        if (name.length < 2 || !comment) {
            status.textContent = 'Please enter your name and comment.';
            return;
        }
        const address = document.querySelector('.footer-contact a[href^="mailto:"]');
        status.textContent = 'If your email app did not open, copy your message and email ' + address.textContent + ' directly.';
        window.location.href = address.href + '?subject=Portfolio%20feedback&body=' +
            encodeURIComponent(comment + '\r\n\r\n' + name);
    });
});
