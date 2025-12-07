# Image Placeholders Guide

To add your photos to the anniversary surprise app, place them in the `/public` folder with these exact names:

## Required Images:

1. **`/public/placeholder-sister.jpg`** - Photo of your sister (daughter)
   - Recommended size: 600x600px or larger (square format works best)
   - Will be displayed in the daughter's message section with a beautiful rounded frame
   - Used around line 60 in `app/page.tsx`

2. **`/public/placeholder-you.jpg`** - Your photo (son)
   - Recommended size: 600x600px or larger (square format works best)
   - Will be displayed in the son's message section with a beautiful rounded frame
   - Used around line 100 in `app/page.tsx`

3. **Letter Background Photos** (5 images for the scrolling gallery):
   - `/public/letter-photo-1.jpg`
   - `/public/letter-photo-2.jpg`
   - `/public/letter-photo-3.jpg`
   - `/public/letter-photo-4.jpg`
   - `/public/letter-photo-5.jpg`
   - Recommended size: 1920x1080px or larger (landscape format works best)
   - These images will scroll automatically in the background when the letter is opened
   - They appear behind the letter content with a dark overlay for text readability
   - You can add more or fewer images by editing the `letterImages` array in `app/page.tsx` (around line 18)

## Image Tips:

- Use high-quality images for best results
- Square images (1:1 aspect ratio) work best for profile photos
- Landscape images work best for letter background photos
- Supported formats: JPG, PNG, WebP
- Make sure images are well-lit and clear
- The images will have a subtle glow effect on hover
- Letter background images will automatically cycle every 4 seconds

## Customization:

You can also replace the placeholder image paths in `app/page.tsx` if you want to use different filenames:
- Search for `placeholder-sister.jpg` for daughter's photo
- Search for `placeholder-you.jpg` for son's photo
- Search for `letterImages` array to modify letter background photos

