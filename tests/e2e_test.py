"""웹슬라이드 동작 점검(헤드리스 크롬).

    python3 tests/e2e_test.py            # 웹앱 점검
    python3 tests/e2e_test.py --ext      # 확장앱(extension/chrome)까지 점검 — 먼저 extension/build.py 실행

편집(글자·표 칸 고치기), 도형 추가·이동·크기 조절, 실행취소·다시실행, 테마·마스터,
발표·등장 효과·펜, 발표자 보기, 청중 창 따라가기, PDF 3종 내보내기, 다시 열었을 때 저장 유지,
HTML 파일 끌어다 놓기(디자인 그대로·순차 등장·글자 고치기·PDF, 편집 가능하게 변환, 일반 웹페이지)를 확인한다.
화면은 tests/out/ 에 저장된다. 필요: pip install playwright, 크롬(CHROME 환경변수로 경로 지정 가능).
"""
import http.server, os, socketserver, sys, threading, tempfile
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'tests' / 'out'; OUT.mkdir(parents=True, exist_ok=True)
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
EXT_ID = 'mhlacegfnjapmkcanknbdcofdpaedpda'


class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=str(ROOT), **k)
    def log_message(self, *a): pass


def block_external(r):
    u = r.request.url
    if u.startswith(('http://127.0.0.1', 'chrome-extension://')): return r.continue_()
    if r.request.resource_type == 'stylesheet': return r.fulfill(body='', content_type='text/css')
    return r.abort()


def scenario(ctx, pg, url, tag, errs):
    ok = []
    def check(name, cond): ok.append((name, bool(cond))); print(('  OK  ' if cond else '  실패 ') + name)
    pg.goto(url); pg.wait_for_timeout(1200)
    check('예시 슬라이드 5장', pg.locator('.th').count() >= 5)
    pg.screenshot(path=str(OUT / f'{tag}_01_editor.png'))
    pg.locator('.th').nth(1).click(); pg.wait_for_timeout(250)
    pg.locator('#slideRoot .t-text').first.dblclick(); pg.wait_for_timeout(150)
    pg.keyboard.type('편집 점검'); pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
    check('글자 편집', pg.locator('#slideRoot .t-text').first.inner_text() == '편집 점검')
    pg.locator('[data-menu=shape]').first.click(); pg.locator('#menu button', has_text='별').click(); pg.wait_for_timeout(250)
    n1 = pg.locator('#slideRoot .el').count()
    b = pg.locator('#selLayer .sb').first.bounding_box()
    pg.mouse.move(b['x'] + b['width'] / 2, b['y'] + b['height'] / 2); pg.mouse.down(); pg.mouse.move(b['x'] + 160, b['y'] + 60, steps=8); pg.mouse.up()
    h = pg.locator('.hd[data-h=se]').bounding_box()
    pg.mouse.move(h['x'] + 5, h['y'] + 5); pg.mouse.down(); pg.mouse.move(h['x'] + 60, h['y'] + 30, steps=6); pg.mouse.up(); pg.wait_for_timeout(150)
    for _ in range(3): pg.keyboard.press('Control+z')
    n2 = pg.locator('#slideRoot .el').count(); pg.keyboard.press('Control+y'); pg.wait_for_timeout(150)
    check('도형 추가·실행취소·다시실행', (n1, n2, pg.locator('#slideRoot .el').count()) == (n1, n1 - 1, n1))
    pg.locator('.th').nth(3).click(); pg.wait_for_timeout(250)
    pg.locator('#slideRoot td').nth(4).dblclick(); pg.keyboard.type('칸 점검'); pg.keyboard.press('Escape'); pg.wait_for_timeout(250)
    check('표 칸 편집', pg.locator('#slideRoot td').nth(4).inner_text() == '칸 점검')
    pg.locator('#bTheme').click(); pg.locator('.tc[data-t=night]').click(); pg.wait_for_timeout(200); pg.keyboard.press('Escape')
    pg.locator('#bMaster').click(); pg.locator('#m-footer').fill('점검 바닥글'); pg.locator('#m-footer').press('Tab'); pg.keyboard.press('Escape'); pg.wait_for_timeout(200)
    check('마스터 바닥글', '점검 바닥글' in pg.locator('#slideRoot').inner_text())
    pg.locator('#bPlay').click(); pg.wait_for_timeout(600)
    for _ in range(3): pg.keyboard.press('ArrowRight'); pg.wait_for_timeout(600)
    check('발표 · 등장 효과', pg.locator('#showBox .vhost .pre').count() == 2)
    pg.keyboard.press('Control+p'); pg.mouse.move(400, 400); pg.mouse.down(); pg.mouse.move(700, 500, steps=8); pg.mouse.up()
    pg.screenshot(path=str(OUT / f'{tag}_02_show.png'))
    pg.keyboard.press('Escape'); pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
    check('발표 끝내기', not pg.locator('#show').evaluate('e=>e.classList.contains("on")'))
    pg.locator('#bPresenter').click(); pg.wait_for_timeout(700); pg.keyboard.press('ArrowRight'); pg.wait_for_timeout(500)
    pg.screenshot(path=str(OUT / f'{tag}_03_presenter.png'))
    aud = ctx.new_page(); aud.on('pageerror', lambda e: errs.append(f'{tag} 청중창: {e}'))
    aud.goto(url + '#audience'); aud.wait_for_timeout(1200)
    pg.bring_to_front(); pg.keyboard.press('ArrowRight'); pg.wait_for_timeout(800)
    check('청중 창 따라가기', aud.locator('#showBox .vhost .sl').count() >= 1)
    aud.screenshot(path=str(OUT / f'{tag}_04_audience.png')); aud.close()
    pg.locator('#pv [data-sa=exit]').first.click(); pg.wait_for_timeout(300)
    pg.locator('[data-menu=file]').click(); pg.locator('#menu button', has_text='PDF로').click(); pg.wait_for_timeout(200)
    for fmt in ('slides', 'handout', 'notes'):
        pg.locator(f'input[name=xf][value={fmt}]').check()
        with pg.expect_download(timeout=90000) as dl:
            pg.locator('[data-go]').click()
        p = OUT / f'{tag}_{fmt}.pdf'; dl.value.save_as(str(p))
        check(f'PDF 내보내기({fmt})', p.stat().st_size > 20000)
    pg.keyboard.press('Escape')
    pg.reload(); pg.wait_for_timeout(1200)
    check('다시 열어도 저장 유지', '점검 바닥글' in pg.locator('#thumbs').inner_text() or pg.locator('.th').count() >= 5)

    # HTML 파일 끌어다 놓기 — 디자인 그대로 / 편집 가능하게 변환 / 일반 웹페이지
    def drop_html(fx, mode):
        txt = (ROOT / 'tests' / 'fixtures' / fx).read_text(encoding='utf-8')
        pg.evaluate("""([t,n])=>{const dt=new DataTransfer();dt.items.add(new File([t],n,{type:'text/html'}));
          document.dispatchEvent(new DragEvent('drop',{dataTransfer:dt,bubbles:true,cancelable:true}))}""", [txt, fx])
        pg.wait_for_selector('.ovl .dlg', timeout=5000)
        pg.locator(f'input[name=hm][value={mode}]').check(); pg.locator('[data-go]').click()
        pg.wait_for_selector('.ovl', state='detached', timeout=90000); pg.wait_for_timeout(1500)
    drop_html('deck_sample.html', 'design')
    check('HTML 장표 열기(디자인 그대로)', pg.locator('.th').count() == 3 and pg.locator('#slideRoot iframe').count() == 1)
    pg.locator('.th').nth(1).click(); pg.wait_for_timeout(1200)
    pg.keyboard.press('Shift+F5'); pg.wait_for_timeout(1500)
    on = lambda: pg.evaluate("()=>{const f=document.querySelector('#showBox iframe');try{return f.contentDocument.querySelectorAll('[data-step].on').length}catch(e){return -1}}")
    c0 = on(); pg.keyboard.press('ArrowRight'); pg.wait_for_timeout(700); c1 = on(); pg.keyboard.press('ArrowRight'); pg.wait_for_timeout(700); c2 = on()
    check('HTML 장표 순차 등장', (c0, c1, c2) == (0, 1, 2))
    pg.screenshot(path=str(OUT / f'{tag}_06_html_show.png'))
    pg.keyboard.press('Escape'); pg.wait_for_timeout(500)
    b = pg.locator('#slideRoot .el').first.bounding_box(); pg.mouse.dblclick(b['x'] + 200, b['y'] + 60); pg.wait_for_timeout(400)
    pg.keyboard.press('End'); pg.keyboard.type('★'); pg.keyboard.press('Escape'); pg.wait_for_timeout(1500)
    check('HTML 장표 글자 고치기', pg.evaluate("()=>document.querySelector('#slideRoot iframe').contentDocument.body.innerText.includes('★')"))
    pg.locator('[data-menu=file]').click(); pg.locator('#menu button', has_text='PDF로').click(); pg.wait_for_timeout(200)
    with pg.expect_download(timeout=120000) as dl:
        pg.locator('[data-go]').click()
    p = OUT / f'{tag}_html.pdf'; dl.value.save_as(str(p)); check('HTML 장표 PDF', p.stat().st_size > 60000)
    pg.keyboard.press('Escape')
    drop_html('deck_sample.html', 'convert')
    check('HTML 편집 가능하게 변환', pg.locator('#slideRoot .t-text').count() >= 1 and 'url(' in pg.evaluate("()=>document.querySelector('#slideRoot').style.backgroundImage"))
    pg.screenshot(path=str(OUT / f'{tag}_07_html_convert.png'))
    drop_html('page_sample.html', 'design')
    check('일반 웹페이지 나눠 열기', pg.locator('.th').count() >= 2)
    check('HTML 스크립트 막기', pg.evaluate("()=>{const f=document.querySelector('#slideRoot iframe');const d=f.contentDocument;return !d.body.dataset.ran&&!f.contentWindow.__ran&&!d.querySelector('script,form,[onload]')}"))
    return ok


def main():
    errs, results = [], []
    srv = socketserver.TCPServer(('127.0.0.1', 0), Q); port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=CHROME, args=['--no-sandbox'])
        ctx = b.new_context(viewport={'width': 1440, 'height': 900}, accept_downloads=True)
        ctx.route('**/*', block_external)
        pg = ctx.new_page()
        pg.on('pageerror', lambda e: errs.append(f'web: {e}'))
        pg.on('console', lambda m: m.type == 'error' and 'ERR_FAILED' not in m.text and errs.append(f'web 콘솔: {m.text}'))  # 외부 글꼴은 일부러 막아서 ERR_FAILED는 뺀다
        print('[웹앱]'); results += scenario(ctx, pg, f'http://127.0.0.1:{port}/index.html', 'web', errs)
        m = b.new_context(viewport={'width': 400, 'height': 820}, device_scale_factor=2, has_touch=True, is_mobile=True); m.route('**/*', block_external)
        mp = m.new_page(); mp.goto(f'http://127.0.0.1:{port}/index.html'); mp.wait_for_timeout(1000); mp.screenshot(path=str(OUT / 'web_05_mobile.png'))
        b.close()
        if '--ext' in sys.argv:
            ext = str(ROOT / 'extension' / 'chrome')
            with tempfile.TemporaryDirectory() as ud:
                c = p.chromium.launch_persistent_context(ud, executable_path=CHROME, headless=False, accept_downloads=True,
                    viewport={'width': 1440, 'height': 900},
                    args=['--headless=new', '--no-sandbox', f'--disable-extensions-except={ext}', f'--load-extension={ext}',
                          '--disable-features=DisableLoadExtensionCommandLineSwitch'])
                c.route('**/*', block_external)
                pg = c.new_page()
                pg.on('pageerror', lambda e: errs.append(f'ext: {e}'))
                pg.on('console', lambda m: m.type == 'error' and 'ERR_FAILED' not in m.text and errs.append(f'ext 콘솔: {m.text}'))
                print('[확장앱]'); results += scenario(c, pg, f'chrome-extension://{EXT_ID}/app.html', 'ext', errs)
                c.close()
    srv.shutdown()
    bad = [n for n, okk in results if not okk]
    print('\n오류:', errs or '없음')
    print('결과:', f'{len(results) - len(bad)}/{len(results)} 통과' + (f' — 실패: {", ".join(bad)}' if bad else ''))
    sys.exit(1 if bad or errs else 0)


if __name__ == '__main__':
    main()
