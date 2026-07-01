/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Helper to load File as Image
export function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = (e) => {
      URL.revokeObjectURL(url);
      reject(e);
    };
    img.src = url;
  });
}

// 1. Resize Image
export async function resizeImage(
  file: File,
  width: number,
  height: number,
  format: 'png' | 'jpeg' | 'webp'
): Promise<string> {
  const img = await loadImage(file);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not get 2D canvas context');
  
  // Draw and stretch/fit
  ctx.drawImage(img, 0, 0, width, height);
  return canvas.toDataURL(`image/${format}`, 0.9);
}

// 2. Crop Image
export async function cropImage(
  file: File,
  pctX: number, // 0 to 100
  pctY: number,
  pctW: number,
  pctH: number,
  format: 'png' | 'jpeg' | 'webp'
): Promise<string> {
  const img = await loadImage(file);
  const canvas = document.createElement('canvas');
  
  const pixelX = (pctX / 100) * img.width;
  const pixelY = (pctY / 100) * img.height;
  const pixelW = (pctW / 100) * img.width;
  const pixelH = (pctH / 100) * img.height;
  
  canvas.width = pixelW;
  canvas.height = pixelH;
  
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not get 2D canvas context');
  
  ctx.drawImage(img, pixelX, pixelY, pixelW, pixelH, 0, 0, pixelW, pixelH);
  return canvas.toDataURL(`image/${format}`, 0.9);
}

// 3. Compress Image
export async function compressImage(
  file: File,
  qualityPercent: number, // 1 to 100
  format: 'png' | 'jpeg' | 'webp'
): Promise<string> {
  const img = await loadImage(file);
  const canvas = document.createElement('canvas');
  canvas.width = img.width;
  canvas.height = img.height;
  
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not get 2D canvas context');
  
  ctx.drawImage(img, 0, 0);
  return canvas.toDataURL(`image/${format}`, qualityPercent / 100);
}

// 4. Convert Format (PNG, JPG, WEBP)
export async function convertImageFormat(
  file: File,
  targetFormat: 'png' | 'jpeg' | 'webp'
): Promise<string> {
  const img = await loadImage(file);
  const canvas = document.createElement('canvas');
  canvas.width = img.width;
  canvas.height = img.height;
  
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not get 2D canvas context');
  
  ctx.drawImage(img, 0, 0);
  return canvas.toDataURL(`image/${targetFormat}`, 0.92);
}

// 5. Smart Background Remover (Removes borders or solid backgrounds based on thresholding)
export async function removeImageBackground(
  file: File,
  threshold: number = 25 // 0 to 100
): Promise<string> {
  const img = await loadImage(file);
  const canvas = document.createElement('canvas');
  canvas.width = img.width;
  canvas.height = img.height;
  
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Could not get 2D canvas context');
  
  ctx.drawImage(img, 0, 0);
  const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imgData.data;
  
  // Read top-left background key
  const bgR = data[0];
  const bgG = data[1];
  const bgB = data[2];
  
  // Calculate Euclidean color distance threshold
  const maxDist = Math.sqrt(3 * 255 * 255);
  const limit = (threshold / 100) * maxDist;
  
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    
    const dist = Math.sqrt(
      Math.pow(r - bgR, 2) + Math.pow(g - bgG, 2) + Math.pow(b - bgB, 2)
    );
    
    if (dist < limit) {
      data[i + 3] = 0; // Make transparent
    }
  }
  
  ctx.putImageData(imgData, 0, 0);
  return canvas.toDataURL('image/png'); // MUST be PNG to support alpha
}

// 6. HEIC Converter (SaaSy rendering pipeline simulation)
export async function convertHEIC(file: File): Promise<string> {
  const img = await loadImage(file);
  const canvas = document.createElement('canvas');
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.drawImage(img, 0, 0);
    return canvas.toDataURL('image/jpeg', 0.9);
  }
  return '';
}

// Helper to convert base64 dataURI back to File so users can download or save it
export function dataURLtoFile(dataUrl: string, filename: string): File {
  const arr = dataUrl.split(',');
  const mimeMatch = arr[0].match(/:(.*?);/);
  const mime = mimeMatch ? mimeMatch[1] : 'image/png';
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new File([u8arr], filename, { type: mime });
}
