from PIL import Image

in_paths = [
    r'C:\Users\kokyp\.gemini\antigravity\brain\62954889-92c8-4db0-bb5d-0f4eeb95dfd6\media__1775456444184.jpg',
    r'C:\Users\kokyp\.gemini\antigravity\brain\62954889-92c8-4db0-bb5d-0f4eeb95dfd6\media__1775456444047.jpg',
    r'C:\Users\kokyp\.gemini\antigravity\brain\62954889-92c8-4db0-bb5d-0f4eeb95dfd6\media__1775456444175.jpg'
]

out_paths = [
    r'p:\cleopatra\public\lotus-1.png',
    r'p:\cleopatra\public\lotus-2.png',
    r'p:\cleopatra\public\lotus-3.png'
]

for i, in_path in enumerate(in_paths):
    out_path = out_paths[i]
    print("Processing", in_path)
    img = Image.open(in_path).convert("RGBA")
    datas = img.getdata()
    newData = []
    
    for item in datas:
        r, g, b, a = item
        brightness = (r * 299 + g * 587 + b * 114) / 1000.0
        if brightness > 150:
            alpha = int(255 * (255 - brightness) / (255 - 150))
            alpha = max(0, min(255, alpha))
            newData.append((r//2, g//2, b//3, alpha))
        else:
            newData.append((r, g, b, 255))
            
    img.putdata(newData)
    img.save(out_path, "PNG")

print("All Extractions Complete!")
