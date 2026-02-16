# Portfolio Setup & Deployment Guide

## 🚀 Quick Start

### Step 1: Open the Website Locally

**Option A: Direct File Opening**
1. Navigate to the `PORTFOLIO` folder
2. Right-click on `index.html`
3. Select "Open with" → Choose your web browser
4. Done! Your portfolio is now running

**Option B: Using Local Server (Recommended)**

On Windows PowerShell:
```powershell
cd "d:\projects\PORTFOLIO"
python -m http.server 8000
# Visit http://localhost:8000
```

## 🎨 Customization Guide

### 1. Update Personal Information

Edit `index.html`:

**Change Name & Tagline** (Lines 127-130):
```html
<h1 class="hero-title">Andrew Muthiani Nzivo</h1>
<p class="hero-tagline">Entry-level ICT Graduate | Networking & Programming Enthusiast</p>
```

**Change Contact Info** (Lines 438-455):
```html
<a href="mailto:nzivoandrew99@gmail.com">nzivoandrew99@gmail.com</a>
<a href="tel:+254718134967">+254 718 134 967</a>
<a href="https://linkedin.com/in/nzivoandrew" target="_blank">linkedin.com/in/nzivoandrew</a>
```

### 2. Add Your Profile Photo

1. Save your photo as `profile.jpg` in the `images/` folder
2. Find the About section in `index.html` (around line 198)
3. Replace the avatar placeholder:

```html
<!-- OLD -->
<div class="avatar-placeholder">
    <i class="fas fa-user-circle"></i>
</div>
<p class="avatar-text">Your Photo</p>

<!-- NEW -->
<div class="avatar-placeholder">
    <img src="images/profile.jpg" alt="Andrew Muthiani Nzivo" style="width: 100%; height: 100%; object-fit: cover; border-radius: 20px;">
</div>
```

### 3. Update Skills Proficiency Levels

Edit `index.html` in the Skills section (lines 264-315):

Find the skill bars and change the `width` percentage:
```html
<div class="skill-item">
    <span class="skill-name">IT Support & Help Desk</span>
    <div class="skill-bar">
        <div class="skill-progress" style="width: 85%"></div>  <!-- Change this -->
    </div>
    <span class="skill-level">85%</span>
</div>
```

### 4. Modify Projects

**Add a New Project:**

Find the appropriate grid (Networking or Programming) in `index.html` and add:

```html
<div class="project-card">
    <div class="project-icon">
        <i class="fas fa-icon-name"></i>
    </div>
    <h4>Your Project Name</h4>
    <p class="project-tech">Technologies Used</p>
    <p class="project-description">Project description goes here.</p>
    <div class="project-tags">
        <span class="tag">Tag1</span>
        <span class="tag">Tag2</span>
    </div>
</div>
```

**Remove a Project:**

Delete the entire `.project-card` div for the project you want to remove.

### 5. Change Color Scheme

Edit `css/styles.css` at the top (lines 6-11):

```css
:root {
    --primary-blue: #0066cc;      /* Change this */
    --secondary-blue: #0052a3;    /* And this */
    --accent-green: #00b366;      /* And this */
    /* ... */
}
```

[Popular Color Combinations](https://colorhunt.co)

### 6. Customize Fonts

Edit the Google Fonts import in `index.html` (line 8):

```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Roboto:wght@300;400;500;700&display=swap" rel="stylesheet">
```

Replace with your preferred fonts from [Google Fonts](https://fonts.google.com)

## 📤 Deployment Options

### Option 1: GitHub Pages (Free)

1. Create a GitHub account
2. Create a new repository named `portfolio`
3. Upload all files to the repository
4. Go to Settings → Pages
5. Select `main` branch as source
6. Your site will be available at `https://yourusername.github.io/portfolio`

### Option 2: Netlify (Free)

1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub
3. Click "New site from Git"
4. Select your portfolio repository
5. Deploy is automatic!

### Option 3: Vercel (Free)

1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Import your portfolio project
4. Automatic deployments on every push

### Option 4: Traditional Web Hosting

1. Upload all files to your hosting provider's server via FTP
2. Ensure `index.html` is in the root directory
3. Access your domain URL

## 🔧 Advanced Customization

### Add Dark Mode

Add this to `css/styles.css`:

```css
@media (prefers-color-scheme: dark) {
    :root {
        --white: #1a1a1a;
        --dark-text: #ffffff;
        --light-bg: #2d2d2d;
    }
}
```

### Connect Contact Form to Email Service

Using [Formspree](https://formspree.io):

1. Sign up at Formspree
2. Create a new form
3. Get your form endpoint
4. Update the form in `index.html`:

```html
<form class="contact-form" action="https://formspree.io/f/YOUR-FORM-ID" method="POST">
    <!-- form fields remain the same -->
</form>
```

### Connect GitHub Projects Dynamically

Use GitHub API to pull projects automatically (requires JavaScript modification).

## 📋 SEO Optimization

Edit `index.html` `<head>` section:

```html
<meta name="description" content="Portfolio of Andrew Muthiani Nzivo, ICT Graduate specializing in Networking and Programming">
<meta name="keywords" content="ICT, Networking, Programming, Web Development, Linux">
<meta name="author" content="Andrew Muthiani Nzivo">
```

## ✅ Testing Checklist

- [ ] All links work (navigation, external links)
- [ ] Mobile responsive (test on phone)
- [ ] Forms validate correctly
- [ ] Charts display properly
- [ ] Images load correctly
- [ ] Animations are smooth
- [ ] Contact form submission works
- [ ] Social media links go to correct profiles

## 🐛 Troubleshooting

**Charts not showing?**
- Make sure Chart.js CDN is loaded: Check line 476 in `index.html`
- Check browser console for errors (F12 → Console)

**Styling looks broken?**
- Clear browser cache (Ctrl+Shift+Delete)
- Make sure CSS file path is correct

**Images not showing?**
- Verify image file names match exactly
- Check file extension (.jpg, .png, etc.)
- Use relative paths: `images/filename.ext`

**Mobile menu not working?**
- Check JavaScript file is loaded correctly
- Look for console errors (F12 → Console)

## 📞 Support Resources

- [MDN Web Docs](https://developer.mozilla.org)
- [CSS Tricks](https://css-tricks.com)
- [Stack Overflow](https://stackoverflow.com)
- [Font Awesome Icons](https://fontawesome.com/icons)

## 🎯 Next Steps

1. ✅ Customize personal information
2. ✅ Add your profile photo
3. ✅ Update your projects
4. ✅ Test all functionality
5. ✅ Deploy to the web
6. ✅ Share with employers and network

---

**Happy building! 🚀**
