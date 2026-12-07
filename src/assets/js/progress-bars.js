// Fills in the About page skill bars to their target width when scrolled into view.
(function () {
	var bars = document.querySelectorAll(".elementor-progress-bar[data-max]");
	if (!bars.length) return;

	if (!("IntersectionObserver" in window)) {
		bars.forEach(function (bar) {
			bar.style.width = bar.getAttribute("data-max") + "%";
		});
		return;
	}

	var observer = new IntersectionObserver(
		function (entries) {
			entries.forEach(function (entry) {
				if (entry.isIntersecting) {
					entry.target.style.width = entry.target.getAttribute("data-max") + "%";
					observer.unobserve(entry.target);
				}
			});
		},
		{ threshold: 0.3 }
	);

	bars.forEach(function (bar) {
		observer.observe(bar);
	});
})();
