// Keeps Calendly links pointing at the current month, so the booking widget
// doesn't land on a past month.
(function () {
	function currentMonth() {
		var now = new Date();
		var month = String(now.getMonth() + 1).padStart(2, "0");
		return now.getFullYear() + "-" + month;
	}

	document.querySelectorAll('a[href^="https://calendly.com/algo3-info/30min"]').forEach(function (link) {
		var url = new URL(link.href);
		if (!url.searchParams.has("month")) {
			url.searchParams.set("month", currentMonth());
			link.href = url.toString();
		}
	});
})();
