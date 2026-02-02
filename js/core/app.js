// js/core/app.js

import { initTyping } from "../animations/typing.js";
import { initNavbar } from "../sections/navbar.js";
import { initProgressAnimation } from "../animations/progress.js";
import { initPortfolioFilter } from "../sections/portfolio.js";
import { initTestimonialsSlider } from "../sections/testimonials.js";
import { initCounters } from "../animations/counters.js";

document.addEventListener("DOMContentLoaded", () => {
    initNavbar();
    initTyping();
    initProgressAnimation();
    initPortfolioFilter();
    initTestimonialsSlider();
    initCounters();
});
