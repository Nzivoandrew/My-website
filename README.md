# Andrew Muthiani Nzivo - Personal Portfolio Website

A modern, responsive portfolio website showcasing an ICT graduate's skills, projects, and experience in networking and programming.

## 🌐 Features

### Pages & Sections

1. **Home** - Landing page with hero section featuring:
   - Name and professional tagline
   - Tech-inspired background with circuit patterns and glowing nodes
   - Call-to-action button "Explore My Work"
   - Animated code snippets

2. **About** - Professional introduction including:
   - Professional bio
   - Photo/avatar placeholder
   - Education timeline (Diploma 2020, Bachelor's 2024 from JKUAT)
   - Smooth timeline animations

3. **Skills** - Comprehensive skill showcase with:
   - **Networking Skills**: IT Support, Network Setup, Cisco Packet Tracer, Linux Administration, Cybersecurity
   - **Programming Skills**: Web Development, Data Annotation, Data Analysis, Virtualization
   - Animated skill progress bars
   - Interactive radar charts using Chart.js

4. **Projects** - Portfolio of work split into:
   - **Networking Projects**: Small Office Network Design, Linux Home Lab, Virtualization Labs
   - **Programming Projects**: Portfolio Website, Cougars Web App, Apartment Management System, Hotel POS System, Homestead Helper, Digital Builder Pros
   - Project cards with technology tags and hover animations

5. **Contact** - Get in touch section featuring:
   - Contact information (Email, Phone, LinkedIn)
   - Contact form with validation
   - Tech-themed background styling

### Design Features

- **Color Palette**: 
  - Primary Blue: #0066cc
  - Secondary Green: #00b366
  - Clean White & Light backgrounds

- **Typography**:
  - Poppins (headings, navigation)
  - Roboto (body text)

- **Responsive Design**:
  - Mobile-first approach
  - Tablet optimized (768px breakpoint)
  - Mobile optimized (480px breakpoint)
  - Works seamlessly on all devices

- **Interactive Elements**:
  - Smooth navigation with active state indicators
  - Hamburger menu for mobile
  - Animated skill bars
  - Project card hover effects
  - Smooth scroll behavior
  - Form validation with notifications

## 📁 Project Structure

```
PORTFOLIO/
├── index.html           # Main HTML file
├── css/
│   └── styles.css      # All CSS styling
├── js/
│   └── script.js       # JavaScript functionality
├── images/             # Image assets folder
├── assets/             # Additional assets
└── README.md           # This file
```

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Grid, Flexbox, animations
- **JavaScript (ES6+)** - DOM manipulation, interactivity
- **Chart.js** - Skill visualization charts
- **Font Awesome** - Icon library
- **Google Fonts** - Poppins & Roboto fonts

## 📱 Responsive Breakpoints

- Desktop: 1200px+ (full layout)
- Tablet: 768px - 1199px (2-column grid)
- Mobile: Below 768px (1-column layout, hamburger menu)

## 🚀 Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No build process or dependencies required

### Installation

1. Clone or download the project
2. Open `index.html` in your web browser
3. Or deploy to a web server

### Local Development

You can use any local server:

**Using Python 3:**
```bash
python -m http.server 8000
```

**Using Python 2:**
```bash
python -m SimpleHTTPServer 8000
```

**Using Node.js (with http-server):**
```bash
npx http-server
```

Then visit `http://localhost:8000`

## 🎨 Customization

### Updating Contact Information

Edit `index.html` in the Contact section:
- Update email: `nzivoandrew99@gmail.com`
- Update phone: `+254 718 134 967`
- Update LinkedIn: `linkedin.com/in/nzivoandrew`

### Adding a Profile Photo

1. Save your photo to the `images/` folder
2. Update the `avatar-placeholder` div in the About section with an `<img>` tag:
```html
<div class="avatar-placeholder">
    <img src="images/your-photo.jpg" alt="Andrew Muthiani Nzivo">
</div>
```

### Modifying Colors

Edit CSS variables in `css/styles.css`:
```css
:root {
    --primary-blue: #0066cc;
    --accent-green: #00b366;
    /* ... other colors ... */
}
```

### Adding New Projects

Add a new `.project-card` div in the `projects-grid`:
```html
<div class="project-card">
    <div class="project-icon">
        <i class="fas fa-icon-name"></i>
    </div>
    <h4>Project Name</h4>
    <p class="project-tech">Technologies Used</p>
    <p class="project-description">Description</p>
    <div class="project-tags">
        <span class="tag">Tag1</span>
        <span class="tag">Tag2</span>
    </div>
</div>
```

## 📧 Contact Form

The contact form includes:
- Form validation (required fields, valid email)
- Success/error notifications
- Visual feedback during submission

**Note**: Currently, the form shows a simulated submission. To enable actual email delivery, integrate with a backend service like:
- EmailJS
- Formspree
- SendGrid
- Your own backend API

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📊 Performance

- Optimized CSS with minimal repaints
- Efficient JavaScript with debouncing
- Responsive images ready
- Lightweight asset loading
- CSS animations for smooth 60fps performance

## 🎯 Future Enhancements

- [ ] Add actual backend for contact form
- [ ] Integrate with GitHub API to display live projects
- [ ] Add blog/articles section
- [ ] Add testimonials section
- [ ] Implement dark/light theme toggle
- [ ] Add PDF resume download
- [ ] Integration with LinkedIn API

## 📄 License

This portfolio website is personal work. Feel free to use as inspiration for your own portfolio.

## 📞 Contact

- Email: nzivoandrew99@gmail.com
- Phone: +254 718 134 967
- LinkedIn: linkedin.com/in/nzivoandrew

---

**Created**: February 2026
**Last Updated**: February 16, 2026

Happy exploring! 🚀
