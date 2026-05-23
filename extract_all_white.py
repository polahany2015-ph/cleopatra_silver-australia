from PIL import Image
import os
in_path = r'C:\Users\kokyp\.gemini\antigravity\brain\62954889-92c8-4db0-bb5d-0f4eeb95dfd6\media__1775456444184.jpg'
out_path = r'p:\cleopatra\public\lotus-transparent.png'

print("Opening image...")
img = Image.open(in_path).convert("RGBA")
datas = img.getdata()
newData = []

for item in datas:
    r, g, b, a = item
    
    # Perceived brightness
    brightness = (r * 299 + g * 587 + b * 114) / 1000.0
    
    # The sky is light beige (brightness > 200), dark buildings are < 150.
    # We softly map brightness 150 to 255 into alpha 255 to 0.
    if brightness > 150:
        alpha = int(255 * (255 - brightness) / (255 - 150))
        alpha = max(0, min(255, alpha))
        
        # Ensure the edges don't have a white halo when placed on dark blue
        # By replacing the rgb with a dark tint, the semi-transparent pixels won't glow white
        newData.append((r//2, g//2, b//3, alpha))
    else:
        # Full opacity for buildings
        newData.append((r, g, b, 255))

img.putdata(newData)
img.save(out_path, "PNG")
print("SUCCESS - Soft background extraction complete!")
