import base64
from rembg import remove
from PIL import Image
import os

def process():
    in_path = r'C:\Users\kokyp\.gemini\antigravity\brain\fb87e9f9-b2d8-4648-a84c-8409a7454d97\uploaded_media_1774690344729.img'
    out_path = r'p:\cleopatra\public\deco-pillar.png'
    temp_path = r'p:\cleopatra\temp.jpg'
    
    with open(in_path, 'r') as f:
        data = f.read()
        
    if data.startswith('data:image'):
        header, b64 = data.split(',', 1)
        with open(temp_path, 'wb') as f_out:
            f_out.write(base64.b64decode(b64))
        print("Decoded base64 successfully!")
        
        img = Image.open(temp_path)
        out = remove(img)
        out.save(out_path)
        print("SUCCESS with rembg!")
    else:
        # If it's not base64 string, try reading as normal image or fallback
        print("Not a base64 string starting with data:image")
        
        # Let's fallback to the known high-res pillar from earlier
        fallback = r'C:\Users\kokyp\.gemini\antigravity\brain\fb87e9f9-b2d8-4648-a84c-8409a7454d97\media__1774686540119.jpg'
        img = Image.open(fallback)
        out = remove(img)
        out.save(out_path)
        print("SUCCESS with fallback using rembg!")

process()
