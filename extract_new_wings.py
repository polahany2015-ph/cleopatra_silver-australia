from rembg import remove
from PIL import Image
import os

in_path = r'C:\Users\kokyp\.gemini\antigravity\brain\8d3c8e06-76e7-4997-9729-8d068ad38bca\media__1776493707797.png'
out_path = r'p:\cleopatra\public\royal-wings-new.png'

print("Opening original image...")
with open(in_path, 'rb') as i:
    input_bytes = i.read()
    print("Running rembg for structure...")
    output_bytes = remove(input_bytes)
    
temp_path = r'p:\cleopatra\temp_wings2.png'
with open(temp_path, 'wb') as o:
    o.write(output_bytes)

print("Applying advanced defringing to eliminate white lines...")
img = Image.open(temp_path).convert("RGBA")
width, height = img.size
datas = img.getdata()
newData = []

# Defringing algorithm:
# We assume the background is pure white (255,255,255).
# For edge pixels, their color is a mix of TrueColor and White.
# We can estimate the blending factor (alpha) by looking at how close the pixel is to white.
# Gold has a low Blue channel (typically < 100). If we see a Blue channel > 180, it's heavily mixed with white.

for item in datas:
    r, g, b, a = item
    if a > 0:
        # Distance to pure white
        dist_w = ((255-r)**2 + (255-g)**2 + (255-b)**2)**0.5
        
        # Pure White (dist_w < 5)
        if dist_w < 10:
            a = 0
            
        # Transition range: from Gold to White
        # Let's use the Blue channel as an estimator for "amount of white" 
        # because gold has low blue, while white has high blue.
        # But we must not destroy bright yellow/gold highlights.
        # White has high R,G,B and very low saturation.
        
        saturation = max(r,g,b) - min(r,g,b)
        luminance = (r + g + b) / 3.0
        
        if luminance > 200 and saturation < 30:
            # It's definitely a grayish/whiteish background pixel.
            # Make it fully transparent.
            a = 0
            
        elif luminance > 120 and saturation < 60:
            # It's an edge pixel blending into white.
            # We want to un-multiply the white.
            # a_new depends on how close it is to the typical pure gold saturation (~100-150)
            # Let's do a simple alpha ramp based on luminance for low-sat pixels.
            # If luminance is 255 -> alpha 0. If luminance is 120 -> alpha 255.
            fraction = (255 - luminance) / (255 - 120)
            a = int(min(a, a * fraction))
            
            # Defringe color (remove white cast)
            # TrueColor * fraction + 255 * (1-fraction) = Color
            # TrueColor = (Color - 255 * (1-fraction)) / fraction
            if fraction > 0.1:
                r_new = max(0, min(255, int((r - 255*(1-fraction)) / fraction)))
                g_new = max(0, min(255, int((g - 255*(1-fraction)) / fraction)))
                b_new = max(0, min(255, int((b - 255*(1-fraction)) / fraction)))
                r, g, b = r_new, g_new, b_new

    newData.append((r, g, b, a))

img.putdata(newData)

# Clean up stray pixels (optional)
# Using a simple pass to remove isolated opaque pixels
img.save(out_path, "PNG")

if os.path.exists(temp_path):
    os.remove(temp_path)

print("SUCCESS - Advanced extraction complete!")
