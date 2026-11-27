/**
 * Site behavior, in plain JavaScript (no libraries):
 *   1. Top menu reacts to scrolling: turns solid after the header band, and
 *      hides while scrolling down / reappears while scrolling up.
 *   2. Mobile menu opens and closes with the hamburger button (and Escape).
 *   3. Gallery thumbnails open in a lightbox.
 *   4. Footer copyright year stays current.
 */
(function () {
	'use strict';

	var desktopNav = document.getElementById('navigation');
	var mobileNav = document.getElementById('mobileNavigation');
	var menuButton = document.getElementById('mobileNavigationTrigger');

	/* ------------------------------------------------------------------
	 * 1. Navigation on scroll
	 *
	 * CSS classes used by main.css:
	 *   .inverse  solid style, once the page has scrolled past the nav
	 *   .up       nav slid out of view (scrolling down)
	 *   .down     nav visible again (scrolling up)
	 * ------------------------------------------------------------------ */

	var SCROLL_DELTA = 5; // Ignore scroll movements smaller than this (px).

	function watchScroll(nav) {
		var lastScrollY = 0;
		var timeoutId = null;

		function update() {
			var navHeight = nav.offsetHeight;
			var scrollY = window.scrollY;

			nav.classList.toggle('inverse', scrollY > navHeight);

			// Leave the nav alone while the mobile menu is open.
			if (nav.classList.contains('in')) {
				return;
			}
			if (Math.abs(scrollY - lastScrollY) < SCROLL_DELTA) {
				return;
			}

			var scrollingDown = scrollY > lastScrollY;
			var atBottom = scrollY + window.innerHeight >= document.documentElement.offsetHeight;

			if (scrollingDown && scrollY > navHeight) {
				nav.classList.add('up');
				nav.classList.remove('down');
			} else if (!atBottom) {
				nav.classList.add('down');
				nav.classList.remove('up');
			}
			lastScrollY = scrollY;
		}

		// Run at most once per 50ms burst of scroll events.
		window.addEventListener('scroll', function () {
			clearTimeout(timeoutId);
			timeoutId = setTimeout(update, 50);
		}, { passive: true });
	}

	watchScroll(desktopNav);
	watchScroll(mobileNav);

	/* ------------------------------------------------------------------
	 * 2. Mobile menu
	 * ------------------------------------------------------------------ */

	function setMenuOpen(open) {
		menuButton.classList.toggle('in', open);
		mobileNav.classList.toggle('in', open);
		menuButton.setAttribute('aria-expanded', open ? 'true' : 'false');
		menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
	}

	menuButton.addEventListener('click', function (event) {
		event.preventDefault();
		setMenuOpen(!menuButton.classList.contains('in'));
	});

	// Escape closes the menu and returns focus to its button.
	document.addEventListener('keydown', function (event) {
		if (event.key === 'Escape' && menuButton.classList.contains('in')) {
			setMenuOpen(false);
			menuButton.focus();
		}
	});

	/* ------------------------------------------------------------------
	 * 3. Gallery lightbox
	 *
	 * Each thumbnail is <a class="gallery-link" href="big-image.png">. Without
	 * JavaScript the link just opens the image; here it opens a <dialog>.
	 * ------------------------------------------------------------------ */

	var galleryLinks = document.querySelectorAll('.gallery-link');

	if (galleryLinks.length && typeof HTMLDialogElement === 'function') {
		var dialog = document.createElement('dialog');
		dialog.className = 'lightbox';
		dialog.innerHTML =
			'<button type="button" class="lightbox-close" aria-label="Close">&times;</button>' +
			'<img alt="">' +
			'<p></p>';
		document.body.appendChild(dialog);

		var dialogImage = dialog.querySelector('img');
		var dialogCaption = dialog.querySelector('p');

		galleryLinks.forEach(function (link) {
			link.addEventListener('click', function (event) {
				event.preventDefault();
				var thumbnail = link.querySelector('img');
				var caption = link.parentNode.querySelector('figcaption');

				dialogImage.src = link.href;
				dialogImage.alt = thumbnail ? thumbnail.alt : '';
				dialogCaption.textContent = caption ? caption.textContent : '';
				dialog.showModal(); // Escape closes it natively.
			});
		});

		dialog.querySelector('.lightbox-close').addEventListener('click', function () {
			dialog.close();
		});

		// Clicking the dark backdrop (outside the image) also closes it.
		dialog.addEventListener('click', function (event) {
			if (event.target === dialog) {
				dialog.close();
			}
		});
	}

	/* ------------------------------------------------------------------
	 * 4. Copyright year
	 * ------------------------------------------------------------------ */

	var year = document.getElementById('year');
	if (year) {
		year.textContent = new Date().getFullYear();
	}
})();
