from PIL import Image
import numpy as np

def make_transparent(input_path, output_path):
    img = Image.open(input_path).convert("RGBA")
    data = np.array(img)
    
    # We will just make pixels that are very close to white transparent.
    # The background is mostly white.
    r, g, b, a = data.T
    white_areas = (r > 240) & (g > 240) & (b > 240)
    data[..., 3][white_areas.T] = 0
    
    Image.fromarray(data).save(output_path)

make_transparent(r"p:\cleopatra\public\assets\alexandria_1.jpg", r"p:\cleopatra\public\assets\alexandria_1.png")
make_transparent(r"p:\cleopatra\public\assets\alexandria_3.jpg", r"p:\cleopatra\public\assets\alexandria_3.png")
make_transparent(r"p:\cleopatra\public\assets\alexandria_4.jpg", r"p:\cleopatra\public\assets\alexandria_4.png")
print("Done converting to PNG with transparency.")
