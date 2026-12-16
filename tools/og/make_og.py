# 언어별 링크 미리보기 그림(1200x630): 한국어 og.jpg에서 제목과 아래 문구만 그 언어로 바꿔요.
# 사용: python3 tools/og/make_og.py <글꼴 폴더>  (Jua, M PLUS Rounded 1c: google/fonts OFL) → og-en.jpg, og-ja.jpg
# 한국어 제목 자리는 짙은 남색 판(금색 테두리)으로 덮고 그 위에 새 제목을 써요.
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter

FD = sys.argv[1].rstrip("/") + "/"
SRC = Image.open("og.jpg").convert("RGB")
TBOX = (488, 30, 740, 230)      # 한국어 제목 자리
PILL = (30, 536, 600, 619)      # 아래 문구 알약 자리

LANGS = {
    "en": dict(t1="Homerun", t2="King", cap="Buy bats, upgrade, swap, hit it out of the park!",
               tf="Jua-Regular.ttf", cf="Jua-Regular.ttf", ts=84),
    "ja": dict(t1="ホームラン王", t2="育成", cap="バットを買って、強化して、場外ホームランまで！",
               tf="MPLUSRounded1c-ExtraBold.ttf", cf="MPLUSRounded1c-Bold.ttf", ts=74),
}


def fit(text, path, size, maxw):
    f = ImageFont.truetype(path, size)
    while f.getlength(text) > maxw and size > 16:
        size -= 2
        f = ImageFont.truetype(path, size)
    return f


for lang, c in LANGS.items():
    im = SRC.copy().convert("RGBA")
    f1 = fit(c["t1"], FD + c["tf"], c["ts"], 330)
    f2 = ImageFont.truetype(FD + c["tf"], min(c["ts"], f1.size + 6))
    w = max(f1.getlength(c["t1"]), f2.getlength(c["t2"]))
    plate = (TBOX[0], TBOX[1], max(TBOX[2], int(TBOX[0] + 26 + w + 26)), TBOX[3])
    ov = Image.new("RGBA", im.size, (0, 0, 0, 0))
    ImageDraw.Draw(ov).rounded_rectangle((plate[0] + 4, plate[1] + 8, plate[2] + 4, plate[3] + 8), radius=26, fill=(0, 0, 0, 120))
    im = Image.alpha_composite(im, ov.filter(ImageFilter.GaussianBlur(8)))
    ov = Image.new("RGBA", im.size, (0, 0, 0, 0))
    ImageDraw.Draw(ov).rounded_rectangle(plate, radius=26, fill=(16, 34, 78, 255), outline=(255, 206, 70, 255), width=4)
    im = Image.alpha_composite(im, ov).convert("RGB")
    d = ImageDraw.Draw(im)
    x = plate[0] + 26
    mid = (plate[1] + plate[3]) // 2
    d.text((x, mid - 6), c["t1"], font=f1, fill=(255, 214, 64), stroke_width=6, stroke_fill=(40, 22, 10), anchor="ls")
    d.text((x, mid + 8), c["t2"], font=f2, fill=(255, 255, 255), stroke_width=6, stroke_fill=(20, 24, 40), anchor="lt")
    # 아래 문구: 원래 알약을 같은 색 판으로 덮고 새 문구
    fc = fit(c["cap"], FD + c["cf"], 34, 900)
    cw = fc.getlength(c["cap"])
    box = (PILL[0] - 8, PILL[1] - 8, max(PILL[2] + 12, int(PILL[0] + cw + 60)), PILL[3] + 8)  # 원래 알약보다 조금 크게
    ov = Image.new("RGBA", im.size, (0, 0, 0, 0))
    ImageDraw.Draw(ov).rounded_rectangle(box, radius=(box[3] - box[1]) // 2, fill=(24, 32, 48, 255))
    im = Image.alpha_composite(im.convert("RGBA"), ov).convert("RGB")
    ImageDraw.Draw(im).text((box[0] + 30, (box[1] + box[3]) // 2), c["cap"], font=fc, fill=(246, 240, 196), anchor="lm")
    im.save(f"og-{lang}.jpg", quality=86, optimize=True, progressive=True)
    print("wrote", f"og-{lang}.jpg", im.size)
