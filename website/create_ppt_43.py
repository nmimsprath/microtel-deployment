from pptx import Presentation
from pptx.util import Pt, Inches
from pptx.dml.color import RGBColor

# Create presentation
prs = Presentation()
# Set to Standard 4:3 Ratio so it is less elongated
prs.slide_width = Inches(10)
prs.slide_height = Inches(7.5)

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
        txBox = slide.shapes.add_textbox(Inches(1), Inches(2.5), Inches(8), Inches(1.5))
        tf = txBox.text_frame
        p = tf.add_paragraph()
        p.text = title_text
        p.font.size = Pt(44)
        p.font.color.rgb = RGBColor(255, 255, 255)
        p.font.bold = True
        
        txBox2 = slide.shapes.add_textbox(Inches(1), Inches(4), Inches(8), Inches(1))
        tf2 = txBox2.text_frame
        p2 = tf2.add_paragraph()
        p2.text = "System Architecture & Implementation Overview"
        p2.font.size = Pt(24)
        p2.font.color.rgb = RGBColor(148, 163, 184) # Slate 400
    else:
        txBox = slide.shapes.add_textbox(Inches(0.5), Inches(0.3), Inches(9), Inches(1))
        tf = txBox.text_frame
        p = tf.add_paragraph()
        p.text = title_text
        p.font.size = Pt(32)
        p.font.color.rgb = RGBColor(255, 255, 255)
        p.font.bold = True

def add_bullet_points(slide, points, top=1.5, left=0.5, width=4.0, height=5):
    txBox = slide.shapes.add_textbox(Inches(left), Inches(top), Inches(width), Inches(height))
    tf = txBox.text_frame
    tf.word_wrap = True
    for idx, point in enumerate(points):
        p = tf.add_paragraph() if idx > 0 else tf.paragraphs[0]
        p.text = "• " + point
        p.font.size = Pt(16)
        p.font.color.rgb = RGBColor(203, 213, 225) # Slate 300
        p.space_after = Pt(12)

def add_code_snippet(slide, code, top=1.5, left=4.8, width=4.8, height=5):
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
    p.font.size = Pt(10)
    p.font.color.rgb = RGBColor(167, 243, 208) # Emerald 200

def add_image(slide, img_path, left=4.8, top=1.5, width=4.8):
    try:
        slide.shapes.add_picture(img_path, Inches(left), Inches(top), width=Inches(width))
    except Exception:
        # Placeholder if image fails
        shape = slide.shapes.add_shape(1, Inches(left), Inches(top), Inches(width), Inches(3))
        shape.fill.solid()
        shape.fill.fore_color.rgb = RGBColor(50, 50, 50)
        tf = shape.text_frame
        tf.text = f"[Image {img_path} not found]"

# ----------------- SLIDES -----------------

# Slide 1
slide1 = prs.slides.add_slide(blank_slide_layout)
apply_theme(slide1, "Micro Tel E-Commerce Platform", is_title_slide=True)

# Slide 2
slide2 = prs.slides.add_slide(blank_slide_layout)
apply_theme(slide2, "1. Premium Glassmorphic Frontend")
add_bullet_points(slide2, [
    "Built with React + Vite + TypeScript for blazing speed.",
    "Dark mode 'Glassmorphism' aesthetic mimics high-end enterprise software.",
    "Responsive grid layouts adapt perfectly from mobile to displays."
])
add_image(slide2, 'ss_home.png')

# Slide 3
slide3 = prs.slides.add_slide(blank_slide_layout)
apply_theme(slide3, "2. Local-First Catalog Architecture")
add_bullet_points(slide3, [
    "No complex database required for initial launch.",
    "Data extracted directly from raw hardware specs into a structured TypeScript catalog.",
    "O(n) time complexity for instant category & brand filtering."
])
code3 = '''// src/data/products.ts
export interface Product {
  id: string;
  name: string;
  company: string;
  price: string;
  image: string;
}

export const products: Product[] = [
  {
    id: "vdp-vl-sv71",
    name: "Panasonic VL-SV71",
    company: "Panasonic",
    price: "₹18,000",
    image: "/assets/..."
  }
];'''
add_code_snippet(slide3, code3)

# Slide 4
slide4 = prs.slides.add_slide(blank_slide_layout)
apply_theme(slide4, "3. Dynamic Filtering Engine")
add_bullet_points(slide4, [
    "Client-side routing via React Router DOM.",
    "URL parameters maintain filter state across reloads.",
    "Instantly segments catalog by specific hardware vertical."
])
add_image(slide4, 'ss_products.png')

# Slide 5
slide5 = prs.slides.add_slide(blank_slide_layout)
apply_theme(slide5, "4. Apple-Style Contextual Cart")
add_bullet_points(slide5, [
    "Frosted acrylic slide-over drawer replaces clunky cart pages.",
    "Real-time quantity adjustments and subtotal calculations.",
    "Powered by a global React Context provider."
])
add_image(slide5, 'ss_cart.png')

# Slide 6
slide6 = prs.slides.add_slide(blank_slide_layout)
apply_theme(slide6, "5. Cart Context Implementation")
add_bullet_points(slide6, [
    "Centralized state management avoids prop drilling.",
    "Exposes clear methods: addToCart, clearCart.",
    "Calculates accurate totals by parsing string prices."
])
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
    // Converts "₹18,000" to 18000
    const basePrice = parseInt(item.price.replace(/\\D/g,''));
    return sum + (basePrice * item.quantity);
  }, 0);
}'''
add_code_snippet(slide6, code6)

# Slide 7
slide7 = prs.slides.add_slide(blank_slide_layout)
apply_theme(slide7, "6. Simulated Secure Checkout")
add_bullet_points(slide7, [
    "Two-step conversion-optimized checkout flow.",
    "Captures shipping, billing, and order summary data.",
    "Integrates directly with the Authentication Context."
])
add_image(slide7, 'ss_checkout.png')

# Slide 8
slide8 = prs.slides.add_slide(blank_slide_layout)
apply_theme(slide8, "7. Future Scalability")
add_bullet_points(slide8, [
    "Current: Orders persisted via secure LocalStorage.",
    "Tracking: Customers have a 'My Orders' dashboard.",
    "Future: Built to swap LocalStorage for PostgreSQL and Stripe Payments."
])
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
add_code_snippet(slide8, code8)

# Save
prs.save('MicroTel_Ultimate_Presentation.pptx')
print("4:3 Presentation successfully created.")
