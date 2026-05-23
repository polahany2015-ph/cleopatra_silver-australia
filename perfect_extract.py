from rembg import remove
from PIL import Image

def perfect_extract():
    try:
        in_path = r'C:\Users\kokyp\.gemini\antigravity\brain\68b4abf9-5000-4e5e-a479-f23c2f1ef1c4\media__1775191242200.jpg'
        out_path = r'p:\cleopatra\public\uploaded-lotus.png'
        
        print("Opening image...", in_path)
        img = Image.open(in_path)
        
        print("Removing background with rembg...")
        out = remove(img)
        
        print("Saving perfect image...", out_path)
        out.save(out_path)
        
        print("SUCCESS")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    perfect_extract()
