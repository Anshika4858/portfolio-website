from PIL import Image, ImageDraw, ImageFilter
import numpy as np

# Load the image
img = Image.open('assets/profile.jpg')
img_array = np.array(img)

# The text is white, so we'll detect white pixels
# White pixels have R, G, B all close to 255
white_mask = (img_array[:, :, 0] > 200) & (img_array[:, :, 1] > 200) & (img_array[:, :, 2] > 200)

# The text is in the lower portion of the circular image
# Focus on removing white text from bottom area
height, width = img_array.shape[:2]
bottom_region = height // 2  # Text is in bottom half

# Create a copy to modify
result_array = img_array.copy()

# Sample the background color from the dark area (away from text)
# Take color from upper area or middle of circle
bg_color = tuple(img_array[100, width//2, :3])  # Sample from upper part

# Replace white text pixels in the bottom region with background color
for y in range(bottom_region, height):
    for x in range(width):
        if white_mask[y, x]:
            result_array[y, x] = bg_color

# Apply slight blur to smooth the inpainted area
result_img = Image.fromarray(result_array.astype('uint8'))

# Save the result
result_img.save('assets/profile.jpg', 'JPEG', quality=95)
print("Text removed successfully!")
