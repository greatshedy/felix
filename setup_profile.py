from PIL import Image
import shutil
import os

# Source image
source = r"C:\Users\NEW USER\Downloads\felix image.jpeg"
dest = r"C:\Users\NEW USER\Downloads\felix\public\profile.jpg"

# Copy and optimize
try:
    # Copy file first
    shutil.copy2(source, dest)
    
    # Open and optimize
    img = Image.open(dest)
    
    # Crop to square if needed
    if img.size[0] != img.size[1]:
        size = min(img.size)
        left = (img.width - size) // 2
        top = (img.height - size) // 2
        right = left + size
        bottom = top + size
        img = img.crop((left, top, right, bottom))
    
    # Resize to 500x500
    img = img.resize((500, 500), Image.Resampling.LANCZOS)
    
    # Save with quality
    img.save(dest, 'JPEG', quality=95)
    
    file_size = os.path.getsize(dest)
    print(f"Success! Profile image saved: {dest}")
    print(f"File size: {file_size} bytes")
    
except Exception as e:
    print(f"Error: {e}")
