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
        assert page.locator('.index button').count()==4
        assert page.locator('.playback').count()==0
        for name in ('Opframe','GCUF Student Portal','StackEron','SKYROW'):
            page.locator('.index button').filter(has_text=name).click()
            assert page.inner_text('.description h3')==name
            page.wait_for_function("document.querySelector('.frame img').naturalWidth>0")
        page.click('.paging button:last-child')
        assert page.inner_text('.description h3')=='Opframe'
        page.click('.preview')
        assert page.is_visible('dialog')
        page.keyboard.press('Escape')
        assert not page.is_visible('dialog')
        page.locator('.preview').press('ArrowRight')
        assert page.inner_text('.description h3')=='GCUF Student Portal'
        page.locator('.preview').press('ArrowLeft')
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
    page.set_viewport_size({'width':960,'height':640})
    page.emulate_media(reduced_motion='no-preference')
    page.wait_for_selector('.playback')
    def capture():
        page.wait_for_timeout(450)
        return page.locator('.hero .fibers').screenshot()
    assert capture()!=capture()
    page.click('.playback')
    assert page.locator('.playback').get_attribute('aria-label')=='Play animation'
    assert capture()==capture()
    page.click('.playback')
    assert capture()!=capture()
    page.add_init_script('HTMLCanvasElement.prototype.getContext=()=>null')
    page.reload()
    page.wait_for_selector('.hero .backup')
    print('Motion, pause, resume and fallback passed')
    mobile = browser.new_page(viewport={'width':375,'height':812},has_touch=True,reduced_motion='reduce')
    mobile.goto(os.getenv('PORTFOLIO_URL','http://127.0.0.1:8766'))
    mobile.click('nav a[href="#projects"]')
    rect=mobile.locator('.preview').bounding_box()
    client=mobile.context.new_cdp_session(mobile)
    for event,x in [('touchStart',275),('touchMove',215),('touchMove',120),('touchEnd',0)]:
        client.send('Input.dispatchTouchEvent',{'type':event,'touchPoints':[{'x':x,'y':rect['y']+80}] if x else []})
    mobile.wait_for_selector('[data-project="gcuf-student-portal"]')
    assert not mobile.is_visible('dialog')
    print('Swipe passed')
