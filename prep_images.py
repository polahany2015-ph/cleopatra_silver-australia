import os
from PIL import Image
import glob
import shutil

ARTIFACTS_DIR = r"C:\Users\kokyp\.gemini\antigravity\brain\fb87e9f9-b2d8-4648-a84c-8409a7454d97"
PUBLIC_DIR = r"p:\cleopatra\public"

def make_transparent(in_path, out_path):
    print(f"Processing {in_path} -> {out_path}")
    img = Image.open(in_path).convert("RGBA")
    datas = img.getdata()
    newData = []
    
    for item in datas:
        if item[0] > 240 and item[1] > 240 and item[2] > 240:
            newData.append((255, 255, 255, 0))
        else:
            newData.append(item)
            
    img.putdata(newData)
    img.save(out_path, "PNG")

# 1. New Cleopatra profile
cleo_vip_src = os.path.join(ARTIFACTS_DIR, "media__1774685103654.jpg")
make_transparent(cleo_vip_src, os.path.join(PUBLIC_DIR, "cleopatra-vip.png"))

# 2. Visa Card Background (no transparency needed, just copy)
visa_src = os.path.join(ARTIFACTS_DIR, "media__1774533284652.jpg")
shutil.copy(visa_src, os.path.join(PUBLIC_DIR, "visa-bg.jpg"))

# 3. The 5 Decorators
decorators = sorted(glob.glob(os.path.join(ARTIFACTS_DIR, "media__1774533775*.jpg")))
names = ["deco-head.png", "deco-wings.png", "deco-pillar.png", "deco-lotus.png", "deco-eye.png"]

for i, src in enumerate(decorators):
    if i < len(names):
        make_transparent(src, os.path.join(PUBLIC_DIR, names[i]))

print("Done processing images!")
