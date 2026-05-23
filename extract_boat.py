import base64
from PIL import Image
import os
import rembg

def extract_boat():
    in_path = r'C:\Users\kokyp\.gemini\antigravity\brain\531f33ea-2514-42bf-9606-abf8926d9538\media__1777082105815.jpg'
    out_path = r'p:\cleopatra\public\assets\boat_animation.png'
    
    img = Image.open(in_path)
    # Extract background
    out = rembg.remove(img)
    out.save(out_path)
    print("Boat extracted successfully to assets/boat_animation.png")

if __name__ == '__main__':
    extract_boat()
