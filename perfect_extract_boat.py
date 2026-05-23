from PIL import Image
import numpy as np

def extract():
    in_path = r'C:\Users\kokyp\.gemini\antigravity\brain\531f33ea-2514-42bf-9606-abf8926d9538\media__1777082105815.jpg'
    out_path = r'p:\cleopatra\public\assets\boat_animation.png'
    
    img = Image.open(in_path).convert("RGBA")
    data = np.array(img)
    
    # The background is white. We will make pixels close to white transparent.
    r, g, b, a = data.T
    # Threshold for white background
    white_areas = (r >= 235) & (g >= 235) & (b >= 235)
    
    data[..., 3][white_areas.T] = 0
    
    # Save the properly extracted boat
    Image.fromarray(data).save(out_path)
    print("Boat perfectly extracted via color threshold.")

if __name__ == '__main__':
    extract()
