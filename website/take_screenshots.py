import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch()
        page = await browser.new_page(viewport={"width": 1920, "height": 1080})
        
        try:
            # Home
            await page.goto('http://localhost:5173/')
            await asyncio.sleep(2)
            await page.screenshot(path='ss_home.png')
            
            # Products
            await page.goto('http://localhost:5173/products')
            await asyncio.sleep(1)
            await page.screenshot(path='ss_products.png')
            
            # Click on first product's "Add to Bag" to populate cart
            buttons = await page.locator('.btn-secondary').all()
            if len(buttons) > 1:
                await buttons[0].click() # This is "View Details" usually
                
            await page.goto('http://localhost:5173/products')
            await asyncio.sleep(1)
            
            # Since cart state is in context, let's just show the empty cart or navigate
            # to a product and add to cart
            await page.goto('http://localhost:5173/product/cp-vta-biometric-attendance')
            await asyncio.sleep(1)
            await page.click('.apple-btn-add')
            await asyncio.sleep(1)
            await page.screenshot(path='ss_cart.png')
            
            # Checkout
            await page.goto('http://localhost:5173/checkout')
            await asyncio.sleep(1)
            await page.screenshot(path='ss_checkout.png')
            
        except Exception as e:
            print("Error taking screenshots:", e)
        finally:
            await browser.close()

asyncio.run(main())
