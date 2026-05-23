from rembg import remove

def process(in_path, out_path):
    print(f"Processing {in_path} to {out_path}")
    with open(in_path, 'rb') as i:
        with open(out_path, 'wb') as o:
            input_bytes = i.read()
            output_bytes = remove(input_bytes)
            o.write(output_bytes)

# Process Pillar
pillar_in = r'C:\Users\kokyp\.gemini\antigravity\brain\fb87e9f9-b2d8-4648-a84c-8409a7454d97\media__1774686540119.jpg'
pillar_out = r'p:\cleopatra\public\deco-pillar.png'
process(pillar_in, pillar_out)

# Process Cleopatra VIP
cleo_in = r'C:\Users\kokyp\.gemini\antigravity\brain\fb87e9f9-b2d8-4648-a84c-8409a7454d97\media__1774685103654.jpg'
cleo_out = r'p:\cleopatra\public\cleopatra-vip.png'
process(cleo_in, cleo_out)

print("ALL SUCCESS")
