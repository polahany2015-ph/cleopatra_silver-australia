from rembg import remove
from PIL import Image

def run():
    raw_img = Image.open(r'p:\cleopatra\public\assets\pharos_raw.jpg').convert('RGBA')
    lh_img = Image.open(r'p:\cleopatra\public\assets\pharos_lighthouse_new.png').convert('RGBA')
    
    # We crop the bottom half of the raw image where the base and boat are.
    # We will give rembg the bottom half so it recognizes the base + boat as the subjects.
    bottom_crop = raw_img.crop((0, int(raw_img.height*0.7), raw_img.width, raw_img.height))
    bottom_extracted = remove(bottom_crop)
    
    # We composite the extracted bottom (base + boat) and the original extracted lighthouse
    final = Image.new("RGBA", raw_img.size, (0,0,0,0))
    final.paste(bottom_extracted, (0, int(raw_img.height*0.7)), bottom_extracted)
    # The lighthouse goes on top to hide any seams
    final.paste(lh_img, (0, 0), lh_img)
    
    final.save(r'p:\cleopatra\public\assets\pharos_final.png')
    print("Done compositing base and boat securely!")

if __name__ == '__main__':
    run()
