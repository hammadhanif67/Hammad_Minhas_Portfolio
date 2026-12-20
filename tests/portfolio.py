import os
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv('CHROME_BIN'))
    page = browser.new_page(reduced_motion='reduce')
    page.set_default_timeout(5000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('response', lambda r: errors.append(r.url) if r.status >= 400 else None)
    for width in (1440, 768, 375, 320):
        page.set_viewport_size({'width': width, 'height': 870})
        page.goto(os.getenv('PORTFOLIO_URL','http://127.0.0.1:8766'))
        page.wait_for_selector('h1')
        page.evaluate('document.fonts.ready')
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        assert page.evaluate("Array.from(document.querySelectorAll('h1 span')).every(e=>e.getBoundingClientRect().right<=innerWidth && e.getBoundingClientRect().left>=0)")
        page.click('nav a[href="#projects"]')
        assert page.locator('article').count()==8
        page.evaluate("document.querySelectorAll('img').forEach(i=>i.loading='eager')")
        page.wait_for_function("Array.from(document.images).every(i=>i.naturalWidth>0)")
        page.click('#projects button')
        assert page.locator('.list article .links a').count()>=8
        page.click('#projects button')
        page.click('nav a[href="#about"]')
        assert page.url.endswith('#about')
        for step in page.locator('.steps button').all():
            step.click()
            assert step.get_attribute('aria-pressed')=='true'
            assert page.inner_text('#stage h3') in step.inner_text()
        page.locator('summary').first.press('Enter')
        assert page.locator('details[open]').count()==1
        page.click('nav a[href="#contact"]')
        assert page.locator('#contact a[href^="mailto:"]').count()==1
        assert page.locator('#contact a[href^="https://wa.me/"]').count()==1
        page.click('footer a[href="#home"]')
        if os.getenv('AXE_JS'):
            page.add_script_tag(path=os.environ['AXE_JS'])
            print(width, page.evaluate('async()=> (await axe.run()).violations.map(v=>[v.id,v.nodes[0].target])'))
        if os.getenv('CAPTURE'):
            page.screenshot(path=f'/tmp/all{width}.png',full_page=True)
    assert not errors, errors
    print("Portfolio checks passed")
