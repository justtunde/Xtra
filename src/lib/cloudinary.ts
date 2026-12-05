import { isRemote } from './backend';

export interface UploadResult {
  url: string;
  provider: 'cloudinary' | 'local';
}

export function isCloudinaryConfigured(): boolean {
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
  return Boolean(
    cloudName &&
      uploadPreset &&
      cloudName !== 'your_cloudinary_cloud_name' &&
      uploadPreset !== 'your_unsigned_upload_preset'
  );
}

async function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const maxDimension = 1400;
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export async function uploadArtworkImage(file: File): Promise<UploadResult> {
  const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

  if (isCloudinaryConfigured() && cloudName && uploadPreset) {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', uploadPreset);
    formData.append('folder', 'xtra-portfolio');

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/image/upload`,
      {
        method: 'POST',
        body: formData,
      }
    );

    if (!response.ok) {
      throw new Error(
        'Cloudinary upload failed. Verify your cloud name and unsigned preset.'
      );
    }

    const data = (await response.json()) as { secure_url?: string };
    if (!data.secure_url) {
      throw new Error('Cloudinary response did not include an image URL.');
    }

    return {
      url: data.secure_url,
      provider: 'cloudinary',
    };
  }

  if (isRemote) {
    // published content lives in a size-limited Firestore document
    throw new Error(
      'Image hosting is not set up. Add your Cloudinary cloud name and upload preset to .env so uploads can be published (see README).'
    );
  }

  const localUrl = await compressImageToDataUrl(file);
  return {
    url: localUrl,
    provider: 'local',
  };
}
