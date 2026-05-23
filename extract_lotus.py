from PIL import Image
import numpy as np
from collections import Counter

def extract_border():
    in_path = r'p:\cleopatra\public\assets\lotus_border.jpg'
    out_path = r'p:\cleopatra\public\assets\lotus_border.png'
    
    img = Image.open(in_path).convert("RGBA")
    data = np.array(img)
    
    # Let's inspect the top-left pixel or the most common edge colors to find the silver background
    # Usually, a border has background on the edges.
    edges = np.concatenate([data[0, :], data[-1, :], data[:, 0], data[:, -1]])
    # Get the RGB values of edges (ignoring alpha)
    rgb_edges = [tuple(p[:3]) for p in edges]
    most_common_rgb = Counter(rgb_edges).most_common(1)[0][0]
    
    print(f"Detected background silver color as: {most_common_rgb}")
    
    bg_r, bg_g, bg_b = most_common_rgb
    
    r, g, b, a = data.T
    
    # We use a tolerance because jpeg artifacts might cause the silver to slightly vary
    tolerance = 45
    bg_areas = (abs(r.astype(int) - bg_r) < tolerance) & \
               (abs(g.astype(int) - bg_g) < tolerance) & \
               (abs(b.astype(int) - bg_b) < tolerance)
               
    data[..., 3][bg_areas.T] = 0
    
    # Save the transparent border
    Image.fromarray(data).save(out_path)
    print("Border extracted perfectly. Saved to lotus_border.png")

if __name__ == '__main__':
    extract_border()
