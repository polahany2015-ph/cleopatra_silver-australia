import os
from PIL import Image

ARTIFACTS_DIR = r"C:\Users\kokyp\.gemini\antigravity\brain\68b4abf9-5000-4e5e-a479-f23c2f1ef1c4"
PUBLIC_DIR = r"p:\cleopatra\public"

in_path = os.path.join(ARTIFACTS_DIR, "media__1775191242200.jpg")
out_path = os.path.join(PUBLIC_DIR, "uploaded-lotus.png")

print(f"Processing {in_path} -> {out_path}")
img = Image.open(in_path).convert("RGBA")
datas = img.getdata()
newData = []

for item in datas:
    # If it is roughly white, make transparent
    if item[0] > 240 and item[1] > 240 and item[2] > 240:
        newData.append((255, 255, 255, 0))
    else:
        newData.append(item)
        
img.putdata(newData)
img.save(out_path, "PNG")
print("Done!")
