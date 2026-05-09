import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        # Launch browser
        browser = await p.chromium.launch(headless=True)
        # Use a slightly more square viewport so it looks better in PPT
        page = await browser.new_page(viewport={"width": 1280, "height": 800})
        
        try:
            print("Capturing Cart...")
            await page.goto('http://localhost:5173/product/vdp-vl-sv71', wait_until='networkidle')
            await asyncio.sleep(1)
            # Click add to bag to open the slide-over cart
            await page.click('.apple-btn-add')
            await asyncio.sleep(1.5) # Wait for slide animation
            await page.screenshot(path='ss_cart.png')
            print("Cart captured.")
            
            print("Capturing Checkout...")
            await page.goto('http://localhost:5173/checkout', wait_until='networkidle')
            await asyncio.sleep(1)
            await page.screenshot(path='ss_checkout.png')
            print("Checkout captured.")
            
        except Exception as e:
            print("Error taking screenshots:", e)
        finally:
            await browser.close()

asyncio.run(main())
