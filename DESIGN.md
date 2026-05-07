# TouchFlow Design System

## Colors

- **Primary** (#3B82F6): Blue — main actions, navigation active, brand script
- **Primary Dark** (#2563EB): Hover states for primary actions
- **Secondary** (#F97171): Coral — accent highlights, warnings, destructive hover
- **Tertiary** (#34D399): Mint — success, confirmations, growth accents
- **Background** (#FFFFFF): Main page background
- **Surface** (#F9FAFB): Off-white background for sections and cards
- **Text Primary** (#111827): Main headings and body text
- **Text Secondary** (#6B7280): Subheadings, descriptions, and metadata
- **Border Default** (#E5E7EB): Subtle dividers and container outlines

## Typography

- **Headline Font**: Figtree (Weight: 700, 800)
- **Body Font**: DM Sans (Weight: 400, 500, 600)
- **Brand Font**: Caveat (Weight: 700) — Used for "Hanh" signature
- **Mono Font**: Inter (Weight: 400, 500)

- **Display**: Figtree 32px-40px bold, 1.1 line height
- **Headline**: Figtree 24px bold, 1.2 line height
- **Subhead**: Figtree 20px semibold, 1.4 line height
- **Body Large**: DM Sans 17px regular, 1.6 line height
- **Body**: DM Sans 15px regular, 1.5 line height
- **Caption**: DM Sans 12px medium, 1.5 line height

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


## Components

### Navbar
- **Brand**: Signature script in Caveat font (#3B82F6). Rotates on hover.
- **Links**: Uppercase Figtree. On hover/active, blue brackets `( )` slide in from the sides.
- **Behavior**: Fixed top. Becomes elevated with a shadow and border on scroll.

### Buttons
- **Primary**: Blue background, white text, pill-shaped. Scales down slightly on press.
- **Secondary**: Light gray background, blue text.
- **Outline**: Transparent background, 2px gray border. Turns blue on hover.
- **Ghost**: No background/border. Fills with subtle gray on hover.
- **Sizes**: SM (36px), MD (48px), LG (56px).

### Badges & Chips
- **Badges**: Small, rounded indicators for metadata. Used for "Eyebrows" above headings.
- **Chips**: Larger interactive or descriptive tags.
    - **Themed Chips**: Specific background/icon colors for tools (e.g., Orange for Figma, Blue for VS Code, Green for Excel).
    - **Hover**: Chips translate up and gain a shadow on hover.

### Cards
- **Default Card**: Surface background, 24px radius, subtle shadow.
- **Service Card**: White background, 16px radius. Icon in a square box that turns blue on hover. Card translates right on hover.
- **Experience Card (exp-entry)**: Large white card with a header divider. Contains grids for responsibilities and outcome pills.

### Inputs
- **Style**: 48px height, 12px radius, light gray border.
- **Focus**: Blue border with a soft blue outer glow (ring).
- **Error**: Red border with light red background.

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

1. **Do** use a minimum 44px touch target for all buttons and links.
2. **Do** use "Spring" animations (350ms, cubic-bezier) for interactive transitions.
3. **Don't** use pure black (#000) for text; use Text Primary (#111827).
4. **Do** ensure contrast ratios are met for accessibility, especially on badges.
5. **Don't** over-shadow components; keep shadows "Subtle" or "Medium" unless it's an overlay.
6. **Do** use semantic HTML (nav, main, section, footer) for better SEO and accessibility.
7. **Do** use `clamp()` for responsive typography to maintain readability across devices.
8. **Don't** rely on hover for critical information; ensure mobile users can see all content.
9. **Do** use the "Eyebrow" pattern to give context to new sections.
10. **Do** maintain consistent border radii (8px / 12px / 16px / 24px) throughout the UI.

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