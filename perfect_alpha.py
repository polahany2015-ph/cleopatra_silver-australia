from rembg import remove

def process():
    in_path = r'C:\Users\kokyp\.gemini\antigravity\brain\68b4abf9-5000-4e5e-a479-f23c2f1ef1c4\media__1775191242200.jpg'
    out_path = r'p:\cleopatra\public\uploaded-lotus.png'
    print(f"Processing {in_path} to {out_path} with alpha matting")
    
    with open(in_path, 'rb') as i:
        with open(out_path, 'wb') as o:
            input_bytes = i.read()
            # use alpha_matting to cleanly strip the white fringe and anti-alias the edges perfectly
            output_bytes = remove(
                input_bytes, 
                alpha_matting=True, 
                alpha_matting_foreground_threshold=240,
                alpha_matting_background_threshold=10,
                alpha_matting_erase_size=10,
                post_process_mask=True
            )
            o.write(output_bytes)

process()
print("Perfect Edge Matting SUCCESS")
