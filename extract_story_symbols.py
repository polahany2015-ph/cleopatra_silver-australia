from PIL import Image
import os

img1_path = r'C:\Users\kokyp\.gemini\antigravity\brain\d5aabaa9-a67d-481a-916c-de7b66cf7e97\media__1776267222930.jpg'
img2_path = r'C:\Users\kokyp\.gemini\antigravity\brain\d5aabaa9-a67d-481a-916c-de7b66cf7e97\media__1776267222934.jpg'
out_dir = r'p:\cleopatra\public'

img1 = Image.open(img1_path).convert("RGB")
img2 = Image.open(img2_path).convert("RGB")

w, h = 1024, 559
col_w = w // 4
row_h = h // 2

def get_crop(img, r, c):
    left = c * col_w
    upper = r * row_h
    right = left + col_w
    lower = upper + row_h
    # let's crop a bit inwards to avoid the dividing lines
    return img.crop((left+5, upper+5, right-5, lower-5))

# 1. Ankh (Image 1, Top-Row, Col 0) -> Delivery (Safe journey)
ankh = get_crop(img1, 0, 0)
ankh.save(os.path.join(out_dir, 'value-ankh.jpg'), quality=95)

# 2. Horus (Image 1, Top-Row, Col 1) -> Authenticity (The true god)
horus = get_crop(img1, 0, 1)
horus.save(os.path.join(out_dir, 'value-horus.jpg'), quality=95)

# 3. Sphinx (Image 1, Bottom-Row, Col 0) -> Luxury (Grandeur)
sphinx = get_crop(img1, 1, 0)
sphinx.save(os.path.join(out_dir, 'value-sphinx.jpg'), quality=95)

# 4. Eye of Horus (Image 2, Top-Row, Col 1) -> Ethics (All seeing eye / transparency)
eye = get_crop(img2, 0, 1)
eye.save(os.path.join(out_dir, 'value-eye.jpg'), quality=95)

print("Saved value symbols!")
