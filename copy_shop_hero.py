import shutil
import os

src = r"C:\Users\kokyp\.gemini\antigravity\brain\fb87e9f9-b2d8-4648-a84c-8409a7454d97\media__1774699313276.jpg"
dst = r"p:\cleopatra\public\shop-hero.jpg"

try:
    shutil.copy(src, dst)
    print("Successfully copied shop hero image.")
except Exception as e:
    print(f"Error copying: {e}")
