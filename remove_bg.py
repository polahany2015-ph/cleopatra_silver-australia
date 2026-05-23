from rembg import remove
from PIL import Image
import os
import sys

input_path = r"C:\Users\kokyp\.gemini\antigravity\brain\ee6afd17-5f07-4423-80a4-d68e26062e90\media__1773925605684.jpg"
output_path = r"public\logo.png"

try:
    input_image = Image.open(input_path)
    output_image = remove(input_image)
    output_image.save(output_path)
    print("Background removed successfully")
except Exception as e:
    print(f"Error: {e}")
    sys.exit(1)
