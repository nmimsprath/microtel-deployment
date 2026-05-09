from pptx import Presentation
from pptx.util import Pt, Inches
from pptx.dml.color import RGBColor

# Create presentation
prs = Presentation()

# Apply a simulated "Modern Dark Geometry" Theme
# We'll use a blank layout for maximum control and apply custom backgrounds/fonts
blank_slide_layout = prs.slide_layouts[6]

def apply_theme(slide, title_text, is_title_slide=False):
    # Dark background
    background = slide.background
    fill = background.fill
    fill.solid()
    fill.fore_color.rgb = RGBColor(15, 23, 42) # Slate 900
    
    # Add a top accent line
    shape = slide.shapes.add_shape(
        1, # msoShapeRectangle
        Inches(0), Inches(0), Inches(10), Inches(0.1)
    )
    shape.fill.solid()
    shape.fill.fore_color.rgb = RGBColor(59, 130, 246) # Blue 500
    shape.line.fill.background()
    
    if is_title_slide:
        # Title slide styling
        txBox = slide.shapes.add_textbox(Inches(1), Inches(2.5), Inches(8), Inches(1.5))
        tf = txBox.text_frame
        p = tf.add_paragraph()
        p.text = title_text
        p.font.size = Pt(44)
        p.font.color.rgb = RGBColor(255, 255, 255)
        p.font.bold = True
        
        # Subtitle
        txBox2 = slide.shapes.add_textbox(Inches(1), Inches(4), Inches(8), Inches(1))
        tf2 = txBox2.text_frame
        p2 = tf2.add_paragraph()
        p2.text = "System Architecture & Implementation Overview"
        p2.font.size = Pt(24)
        p2.font.color.rgb = RGBColor(148, 163, 184) # Slate 400
    else:
        # Standard slide styling
        txBox = slide.shapes.add_textbox(Inches(0.5), Inches(0.3), Inches(9), Inches(1))
        tf = txBox.text_frame
        p = tf.add_paragraph()
        p.text = title_text
        p.font.size = Pt(32)
        p.font.color.rgb = RGBColor(255, 255, 255)
        p.font.bold = True

def add_bullet_points(slide, points, top=1.5, left=0.5, width=4.5, height=5):
    txBox = slide.shapes.add_textbox(Inches(left), Inches(top), Inches(width), Inches(height))
    tf = txBox.text_frame
    tf.word_wrap = True
    for idx, point in enumerate(points):
        p = tf.add_paragraph() if idx > 0 else tf.paragraphs[0]
        p.text = "• " + point
        p.font.size = Pt(18)
        p.font.color.rgb = RGBColor(203, 213, 225) # Slate 300
        p.space_after = Pt(14)

def add_code_snippet(slide, code, top=1.5, left=5.2, width=4.3, height=5):
    txBox = slide.shapes.add_textbox(Inches(left), Inches(top), Inches(width), Inches(height))
    tf = txBox.text_frame
    tf.word_wrap = True
    
    # Fake terminal background
    shape = slide.shapes.add_shape(1, Inches(left), Inches(top), Inches(width), Inches(height))
    shape.fill.solid()
    shape.fill.fore_color.rgb = RGBColor(30, 41, 59) # Slate 800
    shape.line.color.rgb = RGBColor(71, 85, 105) # Border
    
    # Code text
    txBox = slide.shapes.add_textbox(Inches(left+0.2), Inches(top+0.2), Inches(width-0.4), Inches(height-0.4))
    tf = txBox.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = code
    p.font.name = "Consolas"
    p.font.size = Pt(11)
    p.font.color.rgb = RGBColor(167, 243, 208) # Emerald 200

# ----------------- SLIDES -----------------

# Slide 1: Title
slide1 = prs.slides.add_slide(blank_slide_layout)
apply_theme(slide1, "Micro Tel E-Commerce Platform", is_title_slide=True)

# Slide 2: Home Page (Screenshot)
slide2 = prs.slides.add_slide(blank_slide_layout)
apply_theme(slide2, "1. Premium Glassmorphic Frontend")
add_bullet_points(slide2, [
    "Built with React + Vite + TypeScript for blazing speed.",
    "Dark mode 'Glassmorphism' aesthetic mimics high-end enterprise software.",
    "Responsive grid layouts adapt perfectly from mobile to 4K displays."
], width=3.5)
try:
    slide2.shapes.add_picture('ss_home.png', Inches(4.2), Inches(1.5), width=Inches(5.5))
except Exception:
    print("ss_home.png not found")

# Slide 3: Code Snippet - Data Layer
slide3 = prs.slides.add_slide(blank_slide_layout)
apply_theme(slide3, "2. Local-First Catalog Architecture")
add_bullet_points(slide3, [
    "No complex database required for initial launch.",
    "Data extracted directly from raw hardware specs into a structured TypeScript catalog.",
    "O(n) time complexity for instant category & brand filtering."
], width=4.5)
code3 = '''// src/data/products.ts
export interface Product {
  id: string;
  name: string;
  company: string;
  category: string;
  price: string;
  image: string;
  specs: string[];
}

export const products: Product[] = [
  {
    id: "vdp-vl-sv71",
    name: "Panasonic VL-SV71",
    company: "Panasonic",
    category: "Video Door Phones",
    price: "₹18,000",
    ...
  }
];'''
add_code_snippet(slide3, code3, left=5.2)

# Slide 4: Products Page (Screenshot)
slide4 = prs.slides.add_slide(blank_slide_layout)
apply_theme(slide4, "3. Dynamic Filtering Engine")
add_bullet_points(slide4, [
    "Client-side routing via React Router DOM.",
    "URL parameters maintain filter state across reloads.",
    "Instantly segments catalog by specific hardware vertical."
], width=3.5)
try:
    slide4.shapes.add_picture('ss_products.png', Inches(4.2), Inches(1.5), width=Inches(5.5))
except Exception:
    print("ss_products.png not found")

# Slide 5: Shopping Cart System (Screenshot)
slide5 = prs.slides.add_slide(blank_slide_layout)
apply_theme(slide5, "4. Apple-Style Contextual Cart")
add_bullet_points(slide5, [
    "Frosted acrylic slide-over drawer replaces clunky cart pages.",
    "Real-time quantity adjustments and subtotal calculations.",
    "Powered by a global React Context provider."
], width=3.5)
try:
    slide5.shapes.add_picture('ss_cart.png', Inches(4.2), Inches(1.5), width=Inches(5.5))
except Exception:
    print("ss_cart.png not found")

# Slide 6: Code Snippet - Cart Context
slide6 = prs.slides.add_slide(blank_slide_layout)
apply_theme(slide6, "5. Cart Context Implementation")
add_bullet_points(slide6, [
    "Centralized state management avoids prop drilling.",
    "Exposes clear methods: addToCart, toggleCart, clearCart.",
    "Calculates accurate totals by parsing string prices into integers."
], width=4.5)
code6 = '''// src/context/CartContext.tsx
export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  
  const addToCart = (product) => {
    setItems(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) {
        return prev.map(i => i.id === product.id 
          ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const cartTotal = items.reduce((sum, item) => {
    // Parser converts "₹18,000" to 18000
    const basePrice = parseInt(item.price.replace(/\\D/g,''));
    return sum + (basePrice * item.quantity);
  }, 0);
  
  // ...
}'''
add_code_snippet(slide6, code6, left=5.2)

# Slide 7: Checkout Page (Screenshot)
slide7 = prs.slides.add_slide(blank_slide_layout)
apply_theme(slide7, "6. Simulated Secure Checkout")
add_bullet_points(slide7, [
    "Two-step conversion-optimized checkout flow.",
    "Captures shipping, billing, and order summary data.",
    "Integrates directly with the Authentication Context to require login."
], width=3.5)
try:
    slide7.shapes.add_picture('ss_checkout.png', Inches(4.2), Inches(1.5), width=Inches(5.5))
except Exception:
    print("ss_checkout.png not found")

# Slide 8: Future Scalability
slide8 = prs.slides.add_slide(blank_slide_layout)
apply_theme(slide8, "7. Order Tracking & Future Scalability")
add_bullet_points(slide8, [
    "Current: Orders and sessions persisted entirely via secure browser LocalStorage.",
    "Tracking: Customers have a dedicated 'My Orders' dashboard with 'Processing' status.",
    "Future: Architecture built to swap LocalStorage for PostgreSQL and Stripe Payments instantly."
], width=4.5)
code8 = '''// src/context/AuthContext.tsx
const addOrder = (orderData) => {
  const newOrder = {
    ...orderData,
    id: 'ORD-' + Math.floor(Math.random()*1000000),
    date: new Date().toLocaleDateString(),
    status: 'Processing'
  };
  
  setOrders(prev => {
    const updated = [newOrder, ...prev];
    // Persist to browser storage (Simulated DB)
    localStorage.setItem('microtel_orders', 
      JSON.stringify(updated));
    return updated;
  });
};'''
add_code_snippet(slide8, code8, left=5.2)

# Save
prs.save('MicroTel_Ultimate_Presentation.pptx')
print("Ultimate Presentation with images and code successfully created.")
