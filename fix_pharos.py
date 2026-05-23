import cv2
import numpy as np
from PIL import Image

def fix_pharos():
    raw_path = r'p:\cleopatra\public\assets\pharos_raw.jpg'
    img = cv2.imread(raw_path)
    
    # We want to keep the lighthouse (center), the base (bottom), and the boat next to it.
    # The sky and water are mostly blue, orange, and smooth.
    # Let's use GrabCut to get a perfect extraction.
    
    mask = np.zeros(img.shape[:2], np.uint8)
    bgdModel = np.zeros((1,65), np.float64)
    fgdModel = np.zeros((1,65), np.float64)
    
    height, width = img.shape[:2]
    # We define a bounding box that definitely includes the lighthouse (center), the base (bottom), and the boat.
    # The user says "boat next to it".
    rect = (10, 10, width-20, height-10) # Almost the whole image?
    
    # Actually, grabcut needs a good rect. Let's do initial grabcut with rectangle
    cv2.grabCut(img, mask, rect, bgdModel, fgdModel, 5, cv2.GC_INIT_WITH_RECT)
    
    # We can also strongly mark the bottom (base) and center (lighthouse) as foreground!
    mask[height-150:height, int(width*0.2):int(width*0.8)] = cv2.GC_PR_FGD # Base is probable foreground
    mask[height-100:height, int(width*0.3):int(width*0.7)] = cv2.GC_FGD    # Base core is definitely foreground
    mask[100:height, int(width*0.4):int(width*0.6)] = cv2.GC_FGD           # Lighthouse core is definitely foreground
    
    # The sky is definitely background.
    mask[0:int(height*0.3), 0:int(width*0.35)] = cv2.GC_BGD # Top left sky
    mask[0:int(height*0.3), int(width*0.65):width] = cv2.GC_BGD # Top right sky
    
    # The water on the far left and right is background.
    mask[int(height*0.6):height, 0:int(width*0.1)] = cv2.GC_BGD # Far left water
    mask[int(height*0.6):height, int(width*0.9):width] = cv2.GC_BGD # Far right water
    
    cv2.grabCut(img, mask, None, bgdModel, fgdModel, 5, cv2.GC_INIT_WITH_MASK)
    
    mask2 = np.where((mask==2)|(mask==0), 0, 1).astype('uint8')
    img_extracted = img * mask2[:, :, np.newaxis]
    
    # Convert to RGBA
    b, g, r = cv2.split(img_extracted)
    alpha = mask2 * 255
    rgba = cv2.merge([r, g, b, alpha])
    
    out_pil = Image.fromarray(rgba)
    out_pil.save(r'p:\cleopatra\public\assets\pharos_grabcut.png')
    print("Grabcut complete.")

if __name__ == '__main__':
    fix_pharos()
