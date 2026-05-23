from rembg import remove
from PIL import Image
import os

in_path = r'C:\Users\kokyp\.gemini\antigravity\brain\8d3c8e06-76e7-4997-9729-8d068ad38bca\media__1776493707797.png'
out_path = r'p:\cleopatra\public\royal-wings-new.png'

print("Opening original image...")
with open(in_path, 'rb') as i:
    input_bytes = i.read()
    print("Running initial AI background removal...")
    output_bytes = remove(input_bytes)
    
temp_path = r'p:\cleopatra\temp_wings4.png'
with open(temp_path, 'wb') as o:
    o.write(output_bytes)

print("Applying strict anti-gray, anti-blur CRISP extraction...")
img = Image.open(temp_path).convert("RGBA")
datas = img.getdata()
newData = []

for item in datas:
    r, g, b, a = item
    
    # Find max and min channels to compute saturation
    mx = max(r, g, b)
    mn = min(r, g, b)
    sat = mx - mn
    
    # 1. Eliminate gray and white completely. 
    # If it's a bright pixel (mx > 80) and has very low color saturation (sat < 40),
    # it is definitively gray or white haze.
    if mx > 80 and sat < 40:
        a = 0
        
    # 2. Eliminate all blurriness (ضبابية). 
    # We do this by forcing alpha to be incredibly crisp (binary).
    # Any semi-transparent pixel (fuzziness) gets rounded to either fully visible or fully removed.
    if a < 160:
        a = 0
    else:
        a = 255
        
    newData.append((r, g, b, a))

img.putdata(newData)
img.save(out_path, "PNG")

if os.path.exists(temp_path):
    os.remove(temp_path)

print("SUCCESS - Ultra-crisp extraction complete with zero gray haze!")
