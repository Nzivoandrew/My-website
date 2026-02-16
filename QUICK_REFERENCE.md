# Portfolio Website - Quick Reference

## 📂 File Structure
```
d:\projects\PORTFOLIO\
├── index.html          ← Main website file (OPEN THIS)
├── css/
│   └── styles.css      ← All styling
├── js/
│   └── script.js       ← All functionality
├── images/             ← Add your photos here
├── config.js           ← Configuration data
├── README.md           ← Full documentation
├── SETUP.md            ← Deployment guide
└── QUICK_REFERENCE.md  ← This file
```

## 🎯 How to Use

### Start the Website
1. Double-click `index.html` to open in browser
2. Or use a local server: `python -m http.server 8000`

### Make Changes
1. Edit `index.html` for content changes
2. Edit `css/styles.css` for styling changes
3. Edit `js/script.js` for functionality changes
4. Save files and refresh browser (Ctrl+R or Cmd+R)

## 🎨 Key Customization Points

### Update Contact Info
In `index.html` around lines 438-455:
- Email: `nzivoandrew99@gmail.com`
- Phone: `+254 718 134 967`
- LinkedIn: `linkedin.com/in/nzivoandrew`

### Add Profile Photo
Save image to `images/` folder, then replace avatar placeholder in About section

### Change Colors
In `css/styles.css` lines 6-11, modify CSS variables:
```css
--primary-blue: #0066cc;
--accent-green: #00b366;
```

### Update Skills
In `index.html` Skills section (lines 264-315), change `width: XX%` values

### Add/Remove Projects
In `index.html` Projects section, add/remove `.project-card` divs

## 🌐 Deploy Online

### Quick Deploy Options
1. **GitHub Pages**: Push to GitHub, enable Pages in settings
2. **Netlify**: Connect GitHub repo, auto-deploys
3. **Vercel**: Import project, auto-deploys
4. **Web Hosting**: Upload files via FTP

## 🔗 Useful Links

- [Font Awesome Icons](https://fontawesome.com/icons)
- [Google Fonts](https://fonts.google.com)
- [Color Schemes](https://colorhunt.co)
- [Chart.js Docs](https://www.chartjs.org)

## ✨ Features Included

✅ Responsive design (mobile, tablet, desktop)  
✅ Smooth animations & transitions  
✅ Navigation with active states  
✅ Hamburger menu for mobile  
✅ Skill proficiency bars  
✅ Interactive radar charts  
✅ Project showcase cards  
✅ Contact form with validation  
✅ Dark tech-inspired background  
✅ Modern gradient effects  

## 🆘 Quick Fixes

| Issue | Solution |
|-------|----------|
| Charts not showing | Check Chart.js CDN in index.html |
| Mobile menu broken | Press F12, check console for errors |
| Images not displaying | Verify image paths are correct |
| Styling looks off | Clear browser cache (Ctrl+Shift+Delete) |
| Links not working | Check href attributes match section IDs |

## 📱 Test on Mobile

### Browser DevTools (F12)
1. Press F12
2. Click device icon (top-left)
3. Select device from dropdown
4. Test responsiveness

### Real Device
- Connect phone to same WiFi
- Visit `http://[YOUR-IP]:8000`
- Replace [YOUR-IP] with your computer's IP address

## 🚀 Next Steps

1. Open `index.html` in browser
2. Verify everything displays correctly
3. Customize content
4. Add your profile photo
5. Update contact information
6. Deploy to web hosting
7. Share your portfolio!

## 💡 Tips & Tricks

- Use Chrome DevTools (F12) to debug issues
- Keep file names simple without special characters
- Test on mobile before deploying
- Keep backups before making major changes
- Use meaningful project descriptions
- Add relevant tags to projects
- Keep contact information current

## 📊 Browser Support

✅ Chrome/Chromium  
✅ Firefox  
✅ Safari  
✅ Edge  
✅ Mobile browsers (iOS/Android)  

## 🎓 Learning Resources

- [HTML Tutorial](https://www.w3schools.com/html/)
- [CSS Guide](https://www.w3schools.com/css/)
- [JavaScript Basics](https://www.w3schools.com/js/)
- [Responsive Design](https://www.w3schools.com/css/css_rwd_intro.asp)

## 📝 Notes

- Portfolio is fully self-contained (no build process needed)
- Works with just a browser - no installation required
- All code is vanilla HTML/CSS/JavaScript
- External dependencies: Font Awesome, Google Fonts, Chart.js (loaded from CDN)

## ✉️ Contact

- Email: nzivoandrew99@gmail.com
- Phone: +254 718 134 967
- LinkedIn: linkedin.com/in/nzivoandrew

---

**Created**: February 2026  
**Version**: 1.0  
**Status**: Ready to Customize

Good luck with your portfolio! 🎉
