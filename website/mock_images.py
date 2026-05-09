from PIL import Image, ImageDraw, ImageFilter

try:
    # 1. Mock the Cart Image
    print("Mocking ss_cart.png...")
    img = Image.open('ss_products.png').convert('RGBA')
    # Create dark overlay
    overlay = Image.new('RGBA', img.size, (0, 0, 0, 150))
    img = Image.alpha_composite(img, overlay)
    
    # Draw right drawer
    draw = ImageDraw.Draw(img)
    width, height = img.size
    drawer_width = int(width * 0.3)
    draw.rectangle([width - drawer_width, 0, width, height], fill=(30, 41, 59, 230)) # Slate 800
    # Add some mock text lines
    draw.rectangle([width - drawer_width + 40, 40, width - 40, 70], fill=(255, 255, 255, 200))
    for i in range(3):
        y = 120 + i * 80
        draw.rectangle([width - drawer_width + 40, y, width - 40, y + 60], fill=(255, 255, 255, 50))
    # Add checkout button mock
    draw.rectangle([width - drawer_width + 40, height - 100, width - 40, height - 40], fill=(59, 130, 246, 255))
    
    img.convert('RGB').save('ss_cart.png')
    
    # 2. Mock the Checkout Image
    print("Mocking ss_checkout.png...")
    img2 = Image.open('ss_home.png').convert('RGBA')
    draw2 = ImageDraw.Draw(img2)
    # Draw centered checkout form container
    w, h = img2.size
    box_w, box_h = int(w * 0.6), int(h * 0.7)
    x1, y1 = (w - box_w) // 2, (h - box_h) // 2
    x2, y2 = x1 + box_w, y1 + box_h
    
    draw2.rectangle([x1, y1, x2, y2], fill=(15, 23, 42, 240), outline=(59, 130, 246, 255), width=2)
    # Form fields
    draw2.rectangle([x1 + 40, y1 + 40, x1 + 300, y1 + 80], fill=(255, 255, 255, 200)) # Title
    for i in range(4):
        y = y1 + 120 + i * 60
        draw2.rectangle([x1 + 40, y, x2 - 40, y + 40], fill=(255, 255, 255, 20))
    # Place order button
    draw2.rectangle([x1 + 40, y2 - 80, x2 - 40, y2 - 40], fill=(59, 130, 246, 255))
    
    img2.convert('RGB').save('ss_checkout.png')
    print("Mocks generated successfully.")
    
except Exception as e:
    print(f"Error generating mocks: {e}")
