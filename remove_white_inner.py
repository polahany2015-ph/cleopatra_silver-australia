from PIL import Image

in_path = r'p:\cleopatra\public\royal-wings-new.png'
print("Opening image for inner white removal...")
img = Image.open(in_path).convert("RGBA")
datas = img.getdata()
newData = []

for item in datas:
    r, g, b, a = item
    
    # The gold color has high R and G, but low B.
    # Any pixel where R, G, and B are all high is part of the white background/gaps.
    if a > 0:
        if r > 220 and g > 220 and b > 220:
            # Pure white or light gray -> fully transparent
            a = 0
        elif r > 180 and g > 180 and b > 180 and (max(r,g,b) - min(r,g,b)) < 25:
            # Grayish with very low saturation -> transparent
            a = 0
            
    newData.append((r, g, b, a))

img.putdata(newData)
img.save(in_path, "PNG")
print("SUCCESS - Inner white background extracted completely!")
