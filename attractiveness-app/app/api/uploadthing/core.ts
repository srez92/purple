import { createUploadthing, type FileRouter } from 'uploadthing/next';

const f = createUploadthing();

/**
 * UploadThing file router configuration
 * Handles image uploads for the form submission (3 photos required)
 */

export const ourFileRouter = {
  // Image uploader for aesthetic blueprint submissions
  imageUploader: f({ image: { maxFileSize: '10MB', maxFileCount: 3 } })
    .middleware(async ({ req }) => {
      // You can add authentication here if needed
      // For now, we'll allow uploads after Stripe payment is verified in the form

      return { uploadedBy: 'user' };
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log('Upload complete for:', metadata.uploadedBy);
      console.log('File URL:', file.url);

      // Return data that will be accessible on the client
      return { uploadedBy: metadata.uploadedBy, url: file.url };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
