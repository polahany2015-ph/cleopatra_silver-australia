from rembg import remove
from PIL import Image
import numpy as np

def run():
    raw_img = Image.open(r'p:\cleopatra\public\assets\pharos_raw.jpg').convert('RGBA')
    lh_img = Image.open(r'p:\cleopatra\public\assets\pharos_lighthouse_new.png').convert('RGBA')
    
    # Let's crop the left bottom where the boat usually is.
    left_crop = raw_img.crop((0, int(raw_img.height*0.6), int(raw_img.width*0.45), raw_img.height))
    # Use rembg on the left boat
    left_boat = remove(left_crop)
    
    # Right boat?
    right_crop = raw_img.crop((int(raw_img.width*0.55), int(raw_img.height*0.6), raw_img.width, raw_img.height))
    right_boat = remove(right_crop)
    
    # Composite them onto the main extracted image
    out = lh_img.copy()
    out.paste(left_boat, (0, int(raw_img.height*0.6)), left_boat)
    out.paste(right_boat, (int(raw_img.width*0.55), int(raw_img.height*0.6)), right_boat)
    
    out.save(r'p:\cleopatra\public\assets\pharos_with_boats.png')
    print("Done compositing boats!")

if __name__ == '__main__':
    run()
