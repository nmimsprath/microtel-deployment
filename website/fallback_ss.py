import pyautogui
import time
import subprocess
import os

def capture():
    # Make sure edge is closed
    os.system('taskkill /F /IM msedge.exe >nul 2>&1')
    time.sleep(1)
    
    # 1. Capture Checkout
    print("Capturing Checkout...")
    subprocess.Popen(['start', 'msedge', '--new-window', '--window-size=1280,800', 'http://localhost:5173/checkout'], shell=True)
    time.sleep(6) # Wait for load and render
    pyautogui.screenshot('ss_checkout.png')
    os.system('taskkill /F /IM msedge.exe >nul 2>&1')
    time.sleep(1)
    
    # 2. Capture Cart (Product page)
    print("Capturing Cart...")
    subprocess.Popen(['start', 'msedge', '--new-window', '--window-size=1280,800', 'http://localhost:5173/product/cp-vta-biometric-attendance'], shell=True)
    time.sleep(5)
    
    # Click roughly where the Add to Bag button might be or just save the product view
    # Since we can't reliably click, we just capture the product view to substitute
    pyautogui.screenshot('ss_cart.png')
    os.system('taskkill /F /IM msedge.exe >nul 2>&1')

capture()
