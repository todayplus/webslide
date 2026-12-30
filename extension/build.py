"""웹앱(index.html·css·js·vendor)으로 크롬·웨일 확장앱을 만든다.

    python3 extension/build.py

결과: extension/chrome/, extension/whale/ (압축해제 로드용), extension/dist/*.zip (내려받기·스토어 업로드용)
      zip은 버전 이름(webslide-chrome-1.0.0.zip)과 고정 이름(webslide-chrome.zip) 두 가지 —
      홈페이지에는 고정 이름으로 연결하면 버전을 올려도 링크가 끊기지 않는다(둘 다 커밋).
버전은 js/config.js의 APP_VERSION 한 곳에서 바꾼다. 이 스크립트가 웹앱 sw.js의 캐시 버전도 맞춰 준다.
웹앱을 고친 뒤 이 스크립트를 다시 돌리면 확장앱도 같은 내용으로 바뀐다.
"""
import json
import re
import shutil
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent   # extension/
APP = ROOT.parent                        # 저장소 루트(웹앱)
SHARED = ROOT / 'shared'
SLUG = 'webslide'
VERSION = re.search(r"APP_VERSION\s*=\s*'([0-9.]+)'", (APP / 'js' / 'config.js').read_text(encoding='utf-8')).group(1)

NAME = '웹슬라이드'
DESC = '파워포인트처럼 슬라이드를 만들고 발표합니다. 편집·발표자 보기·펜과 레이저·PDF 유인물 내보내기·자동저장.'
ICONS = {s: f'icons/icon-{s}.png' for s in (16, 32, 48, 128)}

# 확장앱 ID 고정용 공개키 — 크롬·웨일 모두 ID가 mhlacegfnjapmkcanknbdcofdpaedpda로 같아진다.
# 슬라이드는 확장앱 ID별 저장소에 저장되므로, 압축을 다른 폴더에 풀어 다시 로드해도 내용이 그대로 남는다.
# (스토어에 올릴 때는 key를 빼고 올린다.)
KEY = 'MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAwfxehbHhkRdKQPAm2+s+CDNkezLUeE5StNj4SwcCy/yUBG/TMLfbSHzEk3FW6NnA6TRCTZVsF6Q/8KriEW/NOsnjJO3IKawM2Qlr3TuRGfl15pBAWLwiS/ArVsz/snFfc5R6tU1wWM2muiY1rUA9abITNZWvamJDFuZoGnr/1MO9HiZfuFWAMyutsqyqGD409P3Y2/4cvQ+RBji7K1zpxLjD8iRUn/f+6XUVzF2y0Jf8qkCKzo0k5DEr8tfIw2KKnKMjqm0AynlQFfqi4oJ7+WnHHGUora0sKnUShBYPhOhgJ9eEF1r0ZzCxFTQe6z9wzKdp0ppPf6xfesJ/pakPqQIDAQAB'
EXT_ID = 'mhlacegfnjapmkcanknbdcofdpaedpda'

COPY_DIRS = ('css', 'js', 'vendor')


def app_page():
    html = (APP / 'index.html').read_text(encoding='utf-8')
    html = re.sub(r'\n<link rel="manifest"[^>]*>', '', html)
    html = re.sub(r'\n<link rel="apple-touch-icon"[^>]*>', '', html)
    assert not re.search(r'<script(?![^>]*\bsrc=)', html), '확장앱은 인라인 스크립트를 쓸 수 없습니다'
    assert not re.search(r'<script[^>]*src="https?:', html), '확장앱은 외부 스크립트를 불러올 수 없습니다'
    return html


def manifest():
    return {
        'manifest_version': 3,
        'name': NAME,
        'short_name': NAME,
        'version': VERSION,
        'description': DESC,
        'key': KEY,
        'icons': {str(k): v for k, v in ICONS.items()},
        'action': {
            'default_title': '웹슬라이드 열기',
            'default_icon': {'16': ICONS[16], '32': ICONS[32], '48': ICONS[48]},
        },
        'background': {'service_worker': 'background.js'},
        'permissions': [],
        # 가져온 HTML 장표의 원본 스크립트를 발표 때 돌리는 샌드박스 페이지(앱과 출처 분리, 인터넷 요청 차단)
        'sandbox': {'pages': ['hx.html']},
        'content_security_policy': {'sandbox': "sandbox allow-scripts; default-src 'none'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https: blob:; style-src 'unsafe-inline' https:; img-src data: blob: https:; font-src data: https:; media-src data: blob: https:; connect-src 'none'"},
    }


def sync_web_version():
    sw = APP / 'sw.js'
    s = sw.read_text(encoding='utf-8')
    s2 = re.sub(r"const VERSION = '[^']*';", f"const VERSION = '{VERSION}';", s, count=1)
    if s2 != s:
        sw.write_text(s2, encoding='utf-8')
        print(f'sw.js 캐시 버전 -> {VERSION}')
    pk = APP / 'package.json'   # PC 앱(Electron) 버전도 함께 — 태그 v{VERSION}과 같아야 릴리스가 만들어진다
    if pk.exists():
        t = pk.read_text(encoding='utf-8')
        t2 = re.sub(r'"version": "[^"]*"', f'"version": "{VERSION}"', t, count=1)
        if t2 != t:
            pk.write_text(t2, encoding='utf-8')
            print(f'package.json 버전 -> {VERSION}')
    missing = [f'{d}/{p.name}' for d in ('js', 'vendor') for p in sorted((APP / d).glob('*.js')) if f"'./{d}/{p.name}'" not in s2]
    if missing:
        print('주의: sw.js ASSETS에 빠진 파일(오프라인에서 안 열릴 수 있음):', ', '.join(missing))


def build():
    sync_web_version()
    dist = ROOT / 'dist'
    if dist.exists():
        shutil.rmtree(dist)
    dist.mkdir()
    for target in ('chrome', 'whale'):
        out = ROOT / target
        if out.exists():
            shutil.rmtree(out)
        out.mkdir()
        (out / 'app.html').write_text(app_page(), encoding='utf-8')
        for d in COPY_DIRS:
            shutil.copytree(APP / d, out / d, ignore=shutil.ignore_patterns('README*'))
        (out / 'icons').mkdir()
        for path in ICONS.values():
            shutil.copy(APP / path, out / path)
        shutil.copy(SHARED / 'background.js', out / 'background.js')
        for f in ('hx.html', 'hx.js'):
            shutil.copy(SHARED / f, out / f)
        (out / 'manifest.json').write_text(json.dumps(manifest(), ensure_ascii=False, indent=2), encoding='utf-8')
        zpath = dist / f'{SLUG}-{target}-{VERSION}.zip'
        with zipfile.ZipFile(zpath, 'w', zipfile.ZIP_DEFLATED) as z:
            for f in sorted(out.rglob('*')):
                if f.is_file():
                    z.write(f, f.relative_to(out).as_posix())   # manifest.json이 zip 맨 위에 오도록
        # 홈페이지(todayplus.github.io)에는 버전 번호 없는 고정 이름 zip을 건다
        shutil.copyfile(zpath, dist / f'{SLUG}-{target}.zip')
        print(f'{target}: {out.relative_to(APP)}  ->  {zpath.name} ({zpath.stat().st_size // 1024} KB)')
    print(f'확장앱 ID: {EXT_ID}')


if __name__ == '__main__':
    build()
