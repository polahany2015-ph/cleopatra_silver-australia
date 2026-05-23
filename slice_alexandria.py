from PIL import Image
import os

img_path = r"C:\Users\kokyp\.gemini\antigravity\brain\531f33ea-2514-42bf-9606-abf8926d9538\media__1777048968894.jpg"
out_dir = r"p:\cleopatra\public\assets"

img = Image.open(img_path)
width, height = img.size

w2 = width // 2
h2 = height // 2

# 1st image: Top-Left
img1 = img.crop((0, 0, w2, h2))
img1.save(os.path.join(out_dir, "alexandria_1.jpg"))

# 2nd image: Top-Right
img2 = img.crop((w2, 0, width, h2))
img2.save(os.path.join(out_dir, "alexandria_2.jpg"))

# 3rd image: Bottom-Left
img3 = img.crop((0, h2, w2, height))
img3.save(os.path.join(out_dir, "alexandria_3.jpg"))

# 4th image: Bottom-Right
img4 = img.crop((w2, h2, width, height))
img4.save(os.path.join(out_dir, "alexandria_4.jpg"))

print("Cropped successfully!")
