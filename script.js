/* -- slides -- */

const slides = [
	{
		"id": "admiral",
		"tab": "Rostov-on-Don, Admiral",
		"city": ["Rostov-on-Don", "LCD admiral"],
		"area": "81 m2",
		"time": "3.5 months",
		"cost": "Upon request",
		"image": "assets/rostov-admiral.png",
		"alt": "Living room in Rostov-on-Don with two black armchairs beside a large window."
	},
	{
		"id": "thieves",
		"tab": "Sochi Thieves",
		"city": ["Sochi", "Thieves"],
		"area": "105 m2",
		"time": "4 months",
		"cost": "Upon request",
		"image": "assets/sochi-thieves.png",
		"alt": "Living and dining room in Sochi with a textured wall, TV, and dining table."
	},
	{
		"id": "patriotic",
		"tab": "Rostov-on-Don Patriotic",
		"city": ["Rostov-on-Don", "Patriotic"],
		"area": "93 m2",
		"time": "3 months",
		"cost": "Upon request",
		"image": "assets/rostov-patriotic.png",
		"alt": "Living room in Rostov-on-Don with white shelves, a TV, and a coffee table."
	}
];



/* -- elements -- */

const city = document.querySelector("#project-city");
const area = document.querySelector("#project-area");
const time = document.querySelector("#project-time");
const cost = document.querySelector("#project-cost");
const tabsContainer = document.querySelector(".projects__tabs");
const dotsContainer = document.querySelector(".projects__dots");
const imageWrap = document.querySelector(".projects__image-wrap");



/* -- text lines -- */

function setLines(element, lines) {
	element.replaceChildren();
	lines.forEach((line, index) => {
		if (index > 0) element.append(document.createElement("br"));
		element.append(line);
	});
}



/* -- slider -- */

function initSlider() {
	const image = document.createElement("img");
	image.className = "projects__image";
	imageWrap.append(image);

	let currentSlide = 0;

	/* -- tabs and dots -- */

	const tabs = slides.map((slide, index) => {
		const tab = document.createElement("a");
		tab.className = "projects__tab";
		tab.href = `#${slide.id}`;
		tab.textContent = slide.tab;
		tab.addEventListener("click", (event) => {
			event.preventDefault();
			renderSlide(index);
		});
		tabsContainer.append(tab);
		return tab;
	});

	const dots = slides.map((_, index) => {
		const dot = document.createElement("button");
		dot.className = "projects__dot";
		dot.type = "button";
		dot.addEventListener("click", () => renderSlide(index));
		dotsContainer.append(dot);
		return dot;
	});

	/* -- slide content -- */

	function renderSlide(index) {
		currentSlide = (index + slides.length) % slides.length;
		const slide = slides[currentSlide];

		setLines(city, slide.city);
		area.textContent = slide.area;
		time.textContent = slide.time;
		cost.textContent = slide.cost;
		image.alt = slide.alt;
		image.src = slide.image;

		for (const controls of [tabs, dots]) {
			controls.forEach((control, controlIndex) => {
				control.classList.toggle("is-active", controlIndex === currentSlide);
			});
		}
	}

	/* -- controls -- */

	document.querySelector("#previous-slide").addEventListener("click", () => {
		renderSlide(currentSlide - 1);
	});

	document.querySelector("#next-slide").addEventListener("click", () => {
		renderSlide(currentSlide + 1);
	});

	renderSlide(0);
}

initSlider();
