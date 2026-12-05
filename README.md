# Monarch Conservation: Protecting the Future of Migration

Demo --> https://nihu-wihu.github.io/Monarch-Conservation/

<img width="1133" height="640" alt="Screenshot2026-12-0412 36 30PM" src="https://github.com/user-attachments/assets/5a055af4-ec73-4249-8355-ee581fd0bcf0" />

### Overview
In this multipage activist toolkit website built with **HTML**, **CSS**, and **JavaScript**, I created an interactive platform raising awareness about the 80%+ decline in Monarch butterfly populations. Visitors can explore the causes behind the crisis, watch an educational National Geographic feature on Monarch migration, learn actionable conservation steps, and generate a personalized protection pledge.

### Project Requirements & Features
This project includes:
- Built a cohesive two-page experience (`index.html` and `help.html`) linked through a consistent horizontal navigation bar.
- Locked page scrolling initially on the homepage so the full-screen hero section acts as a cover screen, smoothly unlocking and scrolling to `#about-section` when the visitor clicks **Explore the Cause** (`unlockBtn`).
- Built a form on `help.html` using JavaScript DOM manipulation (`displayPledge()`) that takes the user's name and region/state to generate a customized Monarch protection pledge.
- Styled the site in `style.css` using a Monarch-inspired palette (`#000000`, `#EB4203`, `#F5A15B`, `#FCEFC3`, and `#00CEC8`), Google Fonts (`Fredoka`, `Quicksand`, and `Space Mono`), radial gradients, and a fixed-background parallax banner.
- Included descriptive `alt` text for images and organized code comments across HTML, CSS, and JavaScript files.

### Extensions
- Added a custom JavaScript lock/unlock mechanism (`window.onbeforeunload` reset + `.unlocked` class toggle) to create an intentional hero landing experience before revealing the rest of the homepage.
- Used the CSS `:empty` pseudo-class (`.pledge-output:empty { display: none; }`) so the pledge output box stays hidden until the user generates their message.

### Image & Media Attributions
- **Hero Wing & Background Images (`assets/hero-wing.png`, `assets/monarch-bg.jpg`):** *(Add your image source/credit links here)*
- **Embedded Video:** *Why Monarch Butterflies Are Endangered & How Migration Works* by National Geographic (via YouTube).
- **Starter Template:** Girls Who Code Activist Toolkit Starter Code.

---
## File Overview

### ← index.html
The homepage featuring the full-screen hero landing section, navigation bar, "The Crisis" overview on native milkweed and habitat loss, a parallax scroll banner, and an embedded National Geographic video.

### ← help.html
The action subpage featuring a three-card conservation guide (*Plant Native Milkweed*, *Go Pesticide-Free*, and *Grow Nectar Flowers*) and the interactive **Your Monarch Pledge** generator.

### ← style.css
Contains all layout, responsive typography, color variables, Flexbox grids, button hover transitions, and scroll-lock rules across both pages.

### ← script.js
Handles page scroll-locking and smooth scrolling on `index.html`, as well as capturing user input to display personalized pledges on `help.html`.

### ← assets
Stores the visual assets used on the site, including `hero-wing.png` and `monarch-bg.jpg`.
