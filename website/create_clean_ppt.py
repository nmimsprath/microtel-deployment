from pptx import Presentation
from pptx.util import Inches, Pt

# Create clean presentation with default 4:3 format
prs = Presentation()
prs.slide_width = Inches(10)
prs.slide_height = Inches(7.5)

# Standard layouts
title_slide_layout = prs.slide_layouts[0]
bullet_slide_layout = prs.slide_layouts[1]

def add_title_slide(title, subtitle):
    slide = prs.slides.add_slide(title_slide_layout)
    slide.shapes.title.text = title
    slide.placeholders[1].text = subtitle
    return slide

def add_bullet_slide(title, points, img_path=None, code=None):
    slide = prs.slides.add_slide(bullet_slide_layout)
    slide.shapes.title.text = title
    
    tf = slide.placeholders[1].text_frame
    tf.word_wrap = True
    
    for idx, point in enumerate(points):
        p = tf.add_paragraph() if idx > 0 else tf.paragraphs[0]
        p.text = point
        p.font.size = Pt(18)
    
    # If there's an image, position the text on the left and image on the right
    if img_path:
        # Resize text box
        slide.placeholders[1].width = Inches(4.5)
        # Add image
        try:
            slide.shapes.add_picture(img_path, Inches(5.0), Inches(2.0), width=Inches(4.5))
        except Exception as e:
            print(f"Missing {img_path}: {e}")
            
    # If code, position on right
    if code:
        slide.placeholders[1].width = Inches(4.0)
        txBox = slide.shapes.add_textbox(Inches(4.5), Inches(2.0), Inches(5.0), Inches(5.0))
        tf_code = txBox.text_frame
        tf_code.word_wrap = True
        p = tf_code.paragraphs[0]
        p.text = code
        p.font.name = "Consolas"
        p.font.size = Pt(12)

    return slide

# Slide 1: Title
add_title_slide("Micro Tel E-Commerce Platform", "System Architecture & Implementation Overview")

# Slide 2: Home Page
add_bullet_slide("1. Premium Frontend UI", [
    "Built with React + Vite + TypeScript for blazing speed.",
    "Dark mode 'Glassmorphism' aesthetic mimics high-end enterprise software.",
    "Responsive grid layouts adapt perfectly from mobile to displays."
], img_path="ss_home.png")

# Slide 3: Code Snippet - Data Layer
code3 = '''// src/data/products.ts
export interface Product {
  id: string;
  name: string;
  company: string;
  price: string;
}

export const products: Product[] = [
  {
    id: "vdp-vl-sv71",
    name: "Panasonic VL-SV71",
    company: "Panasonic",
    price: "₹18,000",
  }
];'''
add_bullet_slide("2. Local-First Catalog Architecture", [
    "No complex database required for initial launch.",
    "Data extracted directly from raw hardware specs into a structured TypeScript catalog.",
    "O(n) time complexity for instant category & brand filtering."
], code=code3)

# Slide 4: Products Page
add_bullet_slide("3. Dynamic Filtering Engine", [
    "Client-side routing via React Router DOM.",
    "URL parameters maintain filter state across reloads.",
    "Instantly segments catalog by specific hardware vertical."
], img_path="ss_products.png")

# Slide 5: Shopping Cart
add_bullet_slide("4. Apple-Style Contextual Cart", [
    "Frosted acrylic slide-over drawer replaces clunky cart pages.",
    "Real-time quantity adjustments and subtotal calculations.",
    "Powered by a global React Context provider."
], img_path="ss_cart.png")

# Slide 6: Checkout Pathway
add_bullet_slide("5. Simulated Secure Checkout", [
    "Two-step conversion-optimized checkout flow.",
    "Captures shipping, billing, and order summary data.",
    "Integrates directly with the Authentication Context."
], img_path="ss_checkout.png")

# Slide 7: Future Scalability
code7 = '''// src/context/AuthContext.tsx
const addOrder = (orderData) => {
  const newOrder = {
    ...orderData,
    id: 'ORD-' + Math.floor(Math.random()*1000000),
    status: 'Processing'
  };
  
  setOrders(prev => {
    const updated = [newOrder, ...prev];
    localStorage.setItem('orders', JSON.stringify(updated));
    return updated;
  });
};'''
add_bullet_slide("6. Order Tracking & Scalability", [
    "Current: Orders persisted via secure browser LocalStorage.",
    "Tracking: Customers have a dedicated 'My Orders' dashboard with 'Processing' status.",
    "Future: Built to swap LocalStorage for PostgreSQL and Stripe Payments."
], code=code7)

prs.save('MicroTel_Native_Presentation.pptx')
print("Native Presentation successfully created.")
