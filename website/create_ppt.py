from pptx import Presentation
from pptx.util import Pt

# Create presentation
prs = Presentation()

# Standard slides (Title and Content)
title_slide_layout = prs.slide_layouts[0]
bullet_slide_layout = prs.slide_layouts[1]

# Slide 1: Title
slide1 = prs.slides.add_slide(title_slide_layout)
title1 = slide1.shapes.title
subtitle1 = slide1.placeholders[1]
title1.text = "Micro Tel Electronics & Telecom"
subtitle1.text = "E-Commerce Platform Architecture & Constructs\nCreated for Micro Tel Enterprise"

# Slide 2: Architecture Overview
slide2 = prs.slides.add_slide(bullet_slide_layout)
slide2.shapes.title.text = "Architecture Overview"
tf2 = slide2.placeholders[1].text_frame
tf2.text = "Frontend Built with Modern React"
p2 = tf2.add_paragraph()
p2.text = "Vite Framework: Ultra-fast compilation and HMR."
p2.level = 1
p3 = tf2.add_paragraph()
p3.text = "TypeScript: Strict type-safety to prevent runtime crashes."
p3.level = 1
p4 = tf2.add_paragraph()
p4.text = "React Router: Seamless, single-page application navigation."
p4.level = 1

# Slide 3: Frontend Design & UI
slide3 = prs.slides.add_slide(bullet_slide_layout)
slide3.shapes.title.text = "Frontend Design & UI"
tf3 = slide3.placeholders[1].text_frame
tf3.text = "Premium Glassmorphic Aesthetic"
p = tf3.add_paragraph()
p.text = "Theme: Custom dark mode tailored for enterprise security."
p.level = 1
p = tf3.add_paragraph()
p.text = "CSS Variables: Scalable color and spacing token system."
p.level = 1
p = tf3.add_paragraph()
p.text = "Responsiveness: Fluid grid layouts adapting from mobile to 4K displays."
p.level = 1

# Slide 4: Data Management
slide4 = prs.slides.add_slide(bullet_slide_layout)
slide4.shapes.title.text = "Data Management"
tf4 = slide4.placeholders[1].text_frame
tf4.text = "Local-First Catalog Structure"
p = tf4.add_paragraph()
p.text = "Data Layer: Centralized products.ts schema."
p.level = 1
p = tf4.add_paragraph()
p.text = "Assets: High-fidelity OEM imagery perfectly mapped to product objects."
p.level = 1
p = tf4.add_paragraph()
p.text = "Filtering Logic: O(n) runtime filtering across categories and brands."
p.level = 1

# Slide 5: Shopping Cart System
slide5 = prs.slides.add_slide(bullet_slide_layout)
slide5.shapes.title.text = "Shopping Cart System"
tf5 = slide5.placeholders[1].text_frame
tf5.text = "Apple-Style Contextual Cart"
p = tf5.add_paragraph()
p.text = "State: Global React Context (CartContext) managing items and totals."
p.level = 1
p = tf5.add_paragraph()
p.text = "UI Implementation: Slide-over frosted glass drawer overlay."
p.level = 1
p = tf5.add_paragraph()
p.text = "Interactivity: Real-time quantity adjustments and badge notifications."
p.level = 1

# Slide 6: Checkout Pathway
slide6 = prs.slides.add_slide(bullet_slide_layout)
slide6.shapes.title.text = "Checkout Pathway"
tf6 = slide6.placeholders[1].text_frame
tf6.text = "Simulated Secure Flow"
p = tf6.add_paragraph()
p.text = "UX Flow: Streamlined two-step address and payment capture."
p.level = 1
p = tf6.add_paragraph()
p.text = "Apple UI Clone: Borrowed conversion-optimized button hierarchies."
p.level = 1
p = tf6.add_paragraph()
p.text = "Order Persistence: Converts cart state into permanent order history."
p.level = 1

# Slide 7: Authentication System
slide7 = prs.slides.add_slide(bullet_slide_layout)
slide7.shapes.title.text = "Authentication System"
tf7 = slide7.placeholders[1].text_frame
tf7.text = "Self-Hosted Client-Side Auth"
p = tf7.add_paragraph()
p.text = "Mechanism: Browser LocalStorage emulation for DB-less persistence."
p.level = 1
p = tf7.add_paragraph()
p.text = "State Management: AuthContext globally protecting routes."
p.level = 1
p = tf7.add_paragraph()
p.text = "User Experience: Dynamic Navbar avatars and dropdowns."
p.level = 1

# Slide 8: Future Scalability
slide8 = prs.slides.add_slide(bullet_slide_layout)
slide8.shapes.title.text = "Future Scalability"
tf8 = slide8.placeholders[1].text_frame
tf8.text = "Path to Full-Stack"
p = tf8.add_paragraph()
p.text = "Payments: Ready for immediate Stripe Checkout Drop-in."
p.level = 1
p = tf8.add_paragraph()
p.text = "Database: Easily swappable from local state to PostgreSQL/Medusa."
p.level = 1
p = tf8.add_paragraph()
p.text = "Next Steps: Production build optimization and CI/CD deployment."
p.level = 1

# Save the presentation
prs.save('MicroTel_Presentation.pptx')
print("Presentation successfully created.")
