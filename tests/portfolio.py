from playwright.sync_api import sync_playwright
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=__import__('os').getenv('CHROME_BIN'),args=['--no-proxy-server','--enable-unsafe-swiftshader'])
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
  assert page.evaluate('document.documentElement.scrollWidth')==width
  slider=page.locator('.drag')
  slider.press('ArrowRight')
  assert slider.get_attribute('aria-valuenow')=='10'
  slider.press('Home')
  rect=slider.bounding_box()
  x,y=rect['x']+70,rect['y']+50
  page.mouse.move(x,y)
  page.mouse.down()
  page.mouse.move(x+75,y)
  page.mouse.up()
  assert slider.get_attribute('aria-valuenow')=='75'
  page.click('[aria-label="Next project"]')
  page.wait_for_function("document.querySelector('.strip').scrollLeft>0")
  page.click('[aria-label="Previous project"]')
  assert page.evaluate("Array.from(document.querySelectorAll('.strip a')).length===8 && Array.from(document.querySelectorAll('.strip a')).every(a=>document.querySelector(a.hash)?.tagName==='ARTICLE')")
  if True:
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
  page.click('.toggle')
  page.click('header a[href="#contact"]')
  assert page.locator('#contact a[href^="mailto:"]').count()==1
 page.add_init_script("HTMLCanvasElement.prototype.getContext=()=>null")
 page.reload()
 page.wait_for_selector('.glass')
 assert page.locator('.drag').count()==0
 assert 'glass.webp' in page.locator('.glass').evaluate("el=>getComputedStyle(el).backgroundImage")
 print("fallback OK")
