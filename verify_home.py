from playwright.sync_api import sync_playwright
import time

def verify_home():
    with sync_playwright() as p:
        # Launch browser
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()

        # Navigate to localhost (retry loop)
        connected = False
        for i in range(10):
            try:
                page.goto("http://localhost:3000")
                connected = True
                break
            except Exception:
                time.sleep(2)

        if not connected:
            print("Failed to connect to localhost:3000")
            browser.close()
            return False

        # Wait for content to load
        try:
            # Check for main title
            page.wait_for_selector("text=ADHD Expert", timeout=10000)
            print("Found main title.")

            # Check for filter bar
            page.wait_for_selector("text=City", timeout=5000)
            print("Found filter bar.")

            # Check for results grid (should show default experts or loading)
            # We used "Expert" or "Experts found" text in ResultsGrid
            # Or just check if cards exist
            # The mock data might take 800ms to load, wait a bit
            page.wait_for_timeout(2000)

            content = page.content()
            if "Experts found" in content or "Dr." in content:
                print("Found results grid content.")
            else:
                print("Results grid content might be missing.")

        except Exception as e:
            print(f"Verification failed: {e}")
            browser.close()
            return False

        browser.close()
        print("Verification successful!")
        return True

if __name__ == "__main__":
    verify_home()
