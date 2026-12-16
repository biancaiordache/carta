# carta

A minimal web app for making beautiful postcards from your own photos.

Upload a photo — it becomes the front of a postcard. Flip it over and write your message on the back, fill in the address, and download it. The design is the product.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Building for Production

```bash
npm run build
npm run preview
```

## Usage

1. **Upload a photo** — Click the postcard or drag a photo onto it
2. **Customize the front** — Use the control buttons to:
   - Apply filters (Vintage, Warm, Faded, Crisp, Mono)
   - Change the border style (Default, White, Classic, None)
   - Add a location badge
   - Add a postmark
3. **Flip to the back** — Write your message and fill in the address
4. **Download** — Save the postcard as an image

## Design

- **Typography**: EB Garamond (postcard text), Caveat (handwritten message), DM Sans (UI)
- **Colors**: Warm, neutral palette (#3a3530, #f5f0e8, #c8bfb0)
- **Aspect ratio**: 3.5:2 (standard postcard)
- **Experience**: Editorial, minimal, analogue in feeling

## Tech Stack

- React 18
- Vite
- html2canvas (for downloading)
- lucide-react (icons)

No accounts, no onboarding, no AI. Just a beautiful postcard object you can download and share.
