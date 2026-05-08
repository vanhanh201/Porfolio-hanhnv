# TouchFlow Design System

## Colors

- **Primary** (#3B82F6): Blue — main actions, navigation active, brand script
- **Primary Dark** (#2563EB): Hover states for primary actions
- **Secondary** (#F97171): Coral — accent highlights, warnings
- **Tertiary** (#34D399): Mint — success, confirmations
- **Background** (#FFFFFF): Main page background
- **Surface** (#FFFFFF): Pure white surface
- **Surface Alt** (#F9FAFB): Off-white background for sections and cards
- **Text Primary** (#111827): Main headings and body text
- **Text Secondary** (#6B7280): Subheadings and metadata
- **Border Default** (#E5E7EB): Subtle dividers

## Typography

- **Headline Font**: Figtree (Weight: 700, 800)
- **Body Font**: DM Sans (Weight: 400, 500, 700)
- **Brand Font**: Caveat (Weight: 700) — Used for "Hanh" logo
- **Mono Font**: Inter (Weight: 400, 500, 800) — Used for modern accents and logic

- **Display**: Figtree 32px-40px bold, 1.1 line height
- **Headline**: Figtree 24px bold, 1.2 line height
- **Subhead**: Figtree 20px semibold, 1.4 line height
- **Body Large**: DM Sans 17px regular, 1.6 line height
- **Body**: DM Sans 15px regular, 1.5 line height

## Spacing & Layout

- **Base unit:** 6px
- **Page Margin:** 18px (Mobile) | Container (Desktop)
- **Section Gap:** 72px - 96px between major sections
- **Component Padding:** 12px (Compact) | 18px (Default) | 24px (Relaxed)

## Iconography

We use **Font Awesome 6 (Free)** for all icons.

### General & Navigation
- `fa-hand-wave`: Hero welcome
- `fa-arrow-down`: Primary CTA / Scroll button
- `fa-chevron-down`: Scroll indicator
- `fa-paper-plane`: Contact / Submit action
- `fa-envelope`: Email address
- `fa-location-dot`: Physical location
- `fa-calendar`: Dates / Timeframe

### Section Indicators (Eyebrows)
- `fa-user-tie`: About / Introduction
- `fa-briefcase`: Work Experience
- `fa-layer-group`: Skills & Tools
- `fa-paper-plane`: Contact Section

### Services & Details
- `fa-server`: ERP Implementation
- `fa-users-rectangle`: Presentation & Guidance
- `fa-people-group`: Teamwork & Collaboration
- `fa-book-open`: Specialized Documentation
- `fa-list-check`: Key Responsibilities
- `fa-chart-line`: Key Outcomes / Achievements
- `fa-route`: Process / Implementation flow

### Technical & Skills
- `fa-code`: Technical Skills category
- `fa-language`: Languages category
- `fa-toolbox`: Tools category
- `fa-pen-nib`: Sketching / Design
- `fa-object-group`: Wireframing
- `fa-palette`: Mockups / UI Design
- `fa-vial`: Prototyping
- `fa-diagram-nested`: Use Cases / Logic
- `fa-html5` & `fa-css3-alt`: Web Development
- `fa-check-double`: Testing / Quality Assurance
- `fa-gears`: Systems (ERP/DMS)
- `fa-figma`: Figma Tool
- `fa-diagram-project`: Diagramming (Draw.io)

### Languages
- `fa-comments`: Native language
- `fa-flag-usa`: English language

## Preloader (Loading Screen)

- **Concept**: Minimalist & Immersive.
- **Animation**: Single high-quality GIF (`animation-bike.gif`) centered on a white background.
- **Visuals**: Borderless GIF container (550px width) that blends seamlessly into the page.
- **Logic**: Fast simulation (1.5s) with immediate reveal upon window load.

## Premium Features

1. **Custom Cursor**: 
   - A dual-element cursor: a primary dot and a smooth-trailing follower circle.
   - Reacts (scales/opacifies) when hovering over interactive elements (links, buttons, cards).
2. **Glassmorphism Navbar**:
   - Transparent at the top of the page.
   - Transitions to a frosted glass effect (blur: 12px, saturate: 180%) upon scroll.
3. **Smooth Scroll**: Refined JS-based scrolling for a high-end, stable transition between sections.
4. **Native Lazy Loading**: All images use `loading="lazy"` to optimize initial performance.

## Components

### Navbar
- **Brand**: Stylized signature "Hanh" in Caveat font.
- **Links**: Modern uppercase Figtree with sliding blue brackets on hover.
- **Avatar**: Dynamic swap between name and photo on scroll.

### Buttons
- **Primary**: Blue background, pill-shaped, scale effect on click.
- **Outline**: 1px border, transparent background.

### Cards
- **Experience Card**: White card with subtle shadow and refined typography.
- **Service Card**: Icon-based cards that translate and change icon color on hover.

## Patterns & Sections

### Section Headers
- **Pattern**: Eyebrow Badge → Main H2 Heading → Descriptive Paragraph.
- **Alignment**: Centered by default for major transitions.

### Hero Section
- **Visuals**: Soft blurred blobs (Blue & Mint) in the background.
- **Typewriter**: Primary color accent with a blinking cursor for dynamic titles.
- **Avatar**: Large image with a gradient ring border and 24px radius.

### Experience Timeline
- **Structure**: A vertical line connecting `exp-entry` cards.
- **Highlights**: Keywords inside descriptions are wrapped in `.exp-highlight` (light blue bg, bold blue text).
- **Outcome Pills**: Modular cards inside experience entries to highlight specific achievements with icons.

### Skill Categories
- **Layout**: 3-column grid on desktop, 1-column on mobile.
- **Header**: Icon in a themed box next to the category title.
- **Content**: Flex-wrap cloud of themed chips.

## Do's and Don'ts

1. **Do** use `loading="lazy"` for all new images.
2. **Do** maintain the 1.5s preloader timing for a snappy feel.
3. **Don't** use borders on the preloader GIF; let it blend.
4. **Do** use Inter for any modern, high-contrast text accents.
5. **Do** ensure contrast accessibility for the Blue/White palette.

## HTML Structure Snippets

### Header (Navbar & Hero)
```html
<!-- NAVBAR -->
<nav class="navbar" id="navbar">
  <div class="navbar__inner container">
    <a href="#" class="navbar__brand">
      <span class="navbar__brand-script">Hanh</span>
    </a>
    <div class="navbar__links" id="desktopNav">
      <a href="#about" class="navbar__link">
        <span class="bracket">(</span> ABOUT <span class="bracket">)</span>
      </a>
      <a href="#experience" class="navbar__link">
        <span class="bracket">(</span> EXPERIENCES <span class="bracket">)</span>
      </a>
      <a href="#skills" class="navbar__link">
        <span class="bracket">(</span> SKILLS <span class="bracket">)</span>
      </a>
      <a href="#contact" class="navbar__link">
        <span class="bracket">(</span> CONTACT <span class="bracket">)</span>
      </a>
    </div>
  </div>
</nav>

<!-- HERO -->
<section id="hero" class="hero">
  <div class="hero__blob hero__blob--blue"></div>
  <div class="hero__blob hero__blob--mint"></div>
  <div class="hero__inner container">
    <div class="hero__text">
      <span class="badge badge-primary">Hi, I'm Nguyen Van Hanh</span>
      <h1 class="hero__title">
        Bridging the gap between<br>
        <span class="hero__typewriter-container">
          <span class="hero__accent" id="typewriter" data-phrases='["Business Analysis","DMS Executive"]'>
            Business Analysis
          </span>
          <span class="hero__cursor">|</span>
        </span>
      </h1>
      <p class="hero__desc text-body-lg text-secondary">
        IT graduate from UTH University. Passionate about translating complex business requirements
        into intuitive, user-friendly product interfaces that solve real-world problems.
      </p>
      <div class="hero__actions">
        <a href="#experience" class="btn btn-primary btn-lg">View Work</a>
      </div>
    </div>
  </section>
```

### Skills & Tools
```html
<section id="skills" class="section skills-section">
  <div class="container">
    <div class="section-header">
      <span class="section-header__eyebrow"><i class="fa-solid fa-layer-group"></i> Skills</span>
      <h2>Skills & Tools</h2>
      <p>Combining analytical thinking with visual design to build products that work and feel great.</p>
    </div>

    <div class="skill-categories">
      <!-- Category Card -->
      <div class="skill-category card">
        <div class="skill-category__header">
          <div class="skill-category__icon"><i class="fa-solid fa-code"></i></div>
          <h3>Technical Skills</h3>
        </div>
        <div class="skill-category__chips">
          <span class="chip chip--orange"><i class="fa-solid fa-pen-nib"></i> Sketch</span>
          <span class="chip chip--blue"><i class="fa-solid fa-object-group"></i> Wireframe</span>
          <span class="chip chip--purple"><i class="fa-solid fa-palette"></i> Mockup</span>
          <!-- ... -->
        </div>
      </div>
      <!-- Other Categories ... -->
    </div>
  </div>
</section>
```

### Contact
```html
<section id="contact" class="section contact-section">
  <div class="container">
    <div class="section-header">
      <span class="section-header__eyebrow"><i class="fa-solid fa-paper-plane"></i> Contact</span>
      <h2>Ready to collaborate?</h2>
    </div>

    <div class="contact-grid">
      <div class="contact-info">
        <!-- Phone/Email/Location items -->
        <div class="contact-info__item">
          <div class="contact-info__label">Email</div>
          <a href="mailto:nguyenhanh030201@gmail.com" class="contact-info__value">nguyenhanh030201@gmail.com</a>
        </div>
      </div>

      <form class="contact-form card" id="contactForm">
        <div class="input-group">
          <label class="input-label">Full name</label>
          <input class="input" type="text" placeholder="Your name">
        </div>
        <button type="submit" class="btn btn-primary btn-lg">Send message</button>
      </form>
    </div>
  </div>
</section>
```