document.addEventListener('DOMContentLoaded', function() {
    // Dropdown logic
    const menuIcon = document.getElementById('menuIcon');
    const dropdownMenu = document.getElementById('dropdownMenu');

    let dropdownTimeout;
    function showDropdown() {
        clearTimeout(dropdownTimeout);
        dropdownMenu.style.opacity = '1';
        dropdownMenu.style.pointerEvents = 'auto';
        dropdownMenu.style.transform = 'translateY(0)';
    }
    function hideDropdown() {
        dropdownTimeout = setTimeout(() => {
            dropdownMenu.style.opacity = '';
            dropdownMenu.style.pointerEvents = '';
            dropdownMenu.style.transform = '';
        }, 120);
    }
    menuIcon.addEventListener('mouseenter', showDropdown);
    menuIcon.addEventListener('mouseleave', hideDropdown);
    dropdownMenu.addEventListener('mouseenter', showDropdown);
    dropdownMenu.addEventListener('mouseleave', hideDropdown);

    // Navigation logic
    document.addEventListener('click', function(e) {
        const target = e.target;
        // Learn more button
        if (target && target.id === 'learnMoreBtn') {
            e.preventDefault();
            openPage('learnmore');
        }
        // Back button on dynamic pages
        if (target && target.id === 'backLink') {
            e.preventDefault();
            showMainPage();
        }
        // Dropdown links
        if (target && target.classList.contains('dropdown-link')) {
            e.preventDefault();
            const page = target.getAttribute('data-page');
            openPage(page);
        }
    });

    function showMainPage() {
        // Restore the original main content
        document.getElementById('main-content').innerHTML = `
            <div class="slide-up-text">
                <h1 class="slide-up-title">Welcome to IVC</h1>
                <p>IVC is more than a market research service.<br>
                We are a focused partner for private investors who want to navigate the fast-moving world of financial markets with clarity and discipline.</p>
                <p>Through in-depth analysis of equities, commodities and cryptocurrencies, we identify market structures, sector strength and high-quality opportunities worth observing. Our work is designed to support thoughtful decision-making. Not by providing signals, but by delivering context, structure and insight.</p>
                <p>IVC exists to reduce noise, save time and help investors approach markets with greater confidence and independence.</p>
                <button class="learn-more-btn" id="learnMoreBtn">Learn more</button>
            </div>
        `;
    }

    function openPage(page) {
        let title = '';
        if (page === 'membership') title = 'Membership';
        if (page === 'concept') title = 'Our Concept';
        if (page === 'about') title = 'About';
        if (page === 'contact') title = 'Contact us';
        let html = '';
        if (page === 'learnmore') {
            html += `<button id="backLink" class="learn-more-btn" style="position:absolute;left:32px;top:160px;z-index:10;">Zurück</button>`;
        } else {
            html += `<button id="backLink" class="learn-more-btn" style="position:absolute;left:32px;top:160px;z-index:10;">Zurück</button>`;
            html += `<div style="margin-top:100px;text-align:center;color:#fff;font-size:2rem;">${title}</div>`;
        }
        if (page === 'membership') {
            html += '<div style="margin-top:18px;text-align:center;color:#fff;font-size:1.25rem;">$49,99 per Month</div>';
        }
        if (page === 'learnmore') {
            html += `<div style="margin:260px auto 0 auto;max-width:700px;color:#fff;font-size:1.08rem;line-height:1.7;text-align:center;padding-bottom:120px;">
                At IVC, we analyse a broad universe of stocks, cryptocurrencies and commodities with one clear objective: identifying high-quality breakout scenarios with favorable risk-reward characteristics.<br><br>
                Our research combines fundamental context with technical structure to filter opportunities that are worth closer attention. We do not provide buy or sell instructions. Instead, we focus on delivering structured market insight that helps investors make their own informed decisions.<br><br>
                Many investors lack the time or resources to continuously scan markets, analyse fundamentals and evaluate technical setups alongside their daily responsibilities. IVC exists to bridge that gap by doing the heavy analytical work and presenting it in a clear, focused and actionable way.<br><br>
                Responsible trading goes beyond finding setups. Execution, position sizing and risk management are equally important. As part of our membership, we provide a practical framework that explains how to approach the setups we publish and how to manage positions in a disciplined and consistent manner.<br><br>
                We provide the research.<br>You make the decisions.
            </div>
            <div style="margin:32px auto 24px auto;font-size:1.18rem;color:#fff;font-weight:600;text-align:center;">Example: AAPL | Nasdaq | Swing Range Breakout</div>
            <img src="APPL.png" alt="APPL Chart" style="display:block;margin:38px auto 0 auto;max-width:650px;width:95vw;height:auto;left:0;right:0;" />
            <div style="margin:38px auto 0 auto;max-width:700px;color:#fff;font-size:1.08rem;line-height:1.7;text-align:center;padding-bottom:120px;">
                When a breakout structure aligns with the underlying fundamental strength of an asset, we will highlight it and share the setup with you.<br><br>
                If the idea fits your approach, you can add the asset to your personal watchlist and follow its development closely. We keep you informed as the structure evolves — whether a breakout begins to form or the scenario becomes invalid.<br><br>
                From there, the decision is entirely yours. You may act based on your own trading plan or apply the execution and risk-management framework provided in our trading guide.<br><br>
                We deliver the context and structure.<br>You decide whether to participate.
            </div>`;
        }
        document.getElementById('main-content').innerHTML = html;
    }
});
