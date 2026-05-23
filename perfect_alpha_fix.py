from rembg import remove
from PIL import Image

in_path = r'C:\Users\kokyp\.gemini\antigravity\brain\8d3c8e06-76e7-4997-9729-8d068ad38bca\media__1776492091668.jpg'
out_path = r'p:\cleopatra\public\royal-wings-new.png'

print("Opening image...")
img = Image.open(in_path).convert("RGBA")

print("Removing background completely...")
# Using default remove() which accurately removes white backgrounds
out = remove(img)

print("Saving image...")
out.save(out_path, "PNG")
print("SUCCESS - White background removed")
