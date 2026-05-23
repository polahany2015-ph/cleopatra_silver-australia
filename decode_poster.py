import base64

in_path = r'C:\Users\kokyp\.gemini\antigravity\brain\531f33ea-2514-42bf-9606-abf8926d9538\uploaded_media_1777050009696.img'
out_path = r'p:\cleopatra\public\australia_silver_ad.jpg'

try:
    with open(in_path, 'r') as f:
        data = f.read()
    
    if data.startswith('data:image'):
        header, b64 = data.split(',', 1)
        with open(out_path, 'wb') as f_out:
            f_out.write(base64.b64decode(b64))
        print("Decoded base64 successfully!")
    else:
        # If it's already binary data, simply copy
        with open(in_path, 'rb') as f:
            b_data = f.read()
        with open(out_path, 'wb') as f_out:
            f_out.write(b_data)
        print("Copied as binary.")
except Exception as e:
    # Just in case it's binary read error above
    with open(in_path, 'rb') as f:
        b_data = f.read()
    with open(out_path, 'wb') as f_out:
        f_out.write(b_data)
    print("Copied as binary after exception.")
