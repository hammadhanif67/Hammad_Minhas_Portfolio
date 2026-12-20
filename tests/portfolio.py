from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=__import__('os').getenv('CHROME_BIN'),args=['--no-proxy-server'])
 page=b.new_page(viewport={'width':1440,'height':900})
 page.on('pageerror',lambda e:print(e))
 page.goto('http://127.0.0.1:8766')
 page.wait_for_timeout(1250)
 page.set_default_timeout(3500)
 page.on("console",lambda msg:print(msg.text) if msg.type=="error" else None)
 page.on("requestfailed",lambda req:print(req.url))
 page.emulate_media(reduced_motion='reduce')
 for width in [1440,768,360]:
  page.set_viewport_size({'width':width,'height':860})
  page.goto('http://127.0.0.1:8766')
  page.wait_for_selector('h1')
  page.click("[aria-label='Next project']")
  assert page.inner_text(".caption strong")=="VistechBot"
  page.click("[aria-label='Previous project']")
  assert page.inner_text(".caption strong")=="LinkAura"
  assert page.evaluate('document.documentElement.scrollWidth')==width
  if width==360:
   page.click('.toggle')
   page.keyboard.press('Escape')
   assert not page.is_visible('nav')
   page.click('.toggle')
  page.click('nav a')
  assert page.url.endswith('#projects')
  page.wait_for_function("Array.from(document.querySelectorAll('article img')).every(i=>i.naturalWidth>0)")
  assert page.locator('article').count()==8
  page.click('#projects button')
  assert page.locator('.list article .actions a').count()>=8
  page.click('#projects button')
  page.locator('summary').first.press('Enter')
  assert page.locator('details[open]').count()==1
  page.click('header a[href="#contact"]')
  assert page.locator('#contact a[href^="mailto:"]').count()==1
