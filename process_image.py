from PIL import Image
import os

# Try to find the most recent JPG in Downloads
downloads_path = os.path.expanduser("~\\Downloads")
jpg_files = []

if os.path.exists(downloads_path):
    for file in os.listdir(downloads_path):
        if file.lower().endswith(('.jpg', '.jpeg', '.png')):
            full_path = os.path.join(downloads_path, file)
            jpg_files.append((full_path, os.path.getmtime(full_path)))

if jpg_files:
    # Get most recent file
    latest_image = max(jpg_files, key=lambda x: x[1])[0]
    print(f"Found image: {latest_image}")
    
    # Open and optimize the image
    img = Image.open(latest_image)
    
    # Crop to square
    size = min(img.size)
    left = (img.width - size) // 2
    top = (img.height - size) // 2
    right = left + size
    bottom = top + size
    img_cropped = img.crop((left, top, right, bottom))
    
    # Resize to 500x500
    img_resized = img_cropped.resize((500, 500), Image.Resampling.LANCZOS)
    
    # Save to public folder
    public_folder = os.path.join(os.getcwd(), 'public')
    os.makedirs(public_folder, exist_ok=True)
    
    output_path = os.path.join(public_folder, 'profile.jpg')
    img_resized.save(output_path, 'JPEG', quality=95)
    print(f"Image saved to: {output_path}")
else:
    print("No recent image files found in Downloads")
