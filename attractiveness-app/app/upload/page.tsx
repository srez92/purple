'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Sparkles, Upload, Camera, Check, X, ArrowRight } from 'lucide-react';

type PhotoSlot = {
  id: string;
  label: string;
  description: string;
  file: File | null;
  preview: string | null;
};

export default function UploadPage() {
  const router = useRouter();
  const [photoSlots, setPhotoSlots] = useState<PhotoSlot[]>([
    {
      id: 'front',
      label: 'Front View',
      description: 'Face camera directly, neutral expression',
      file: null,
      preview: null
    },
    {
      id: 'side',
      label: 'Side Profile',
      description: 'Turn 90° to show profile',
      file: null,
      preview: null
    },
    {
      id: 'three-quarter',
      label: '3/4 View',
      description: 'Turn 45° for angled view',
      file: null,
      preview: null
    }
  ]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileChange = (slotId: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Create preview URL
    const previewUrl = URL.createObjectURL(file);

    setPhotoSlots(slots =>
      slots.map(slot =>
        slot.id === slotId
          ? { ...slot, file, preview: previewUrl }
          : slot
      )
    );
  };

  const removePhoto = (slotId: string) => {
    setPhotoSlots(slots =>
      slots.map(slot => {
        if (slot.id === slotId && slot.preview) {
          URL.revokeObjectURL(slot.preview);
          return { ...slot, file: null, preview: null };
        }
        return slot;
      })
    );
  };

  const canAnalyze = photoSlots.every(slot => slot.file !== null);

  const handleAnalyze = async () => {
    if (!canAnalyze) return;

    setIsAnalyzing(true);

    // Store images in session storage (in a real app, you'd upload to server)
    const imageData = photoSlots.map(slot => ({
      id: slot.id,
      preview: slot.preview
    }));

    if (typeof window !== 'undefined') {
      sessionStorage.setItem('uploadedImages', JSON.stringify(imageData));
    }

    // Simulate processing delay
    setTimeout(() => {
      router.push('/analyzing');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2">
              <Sparkles className="w-8 h-8 text-purple-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                AttractiveAI
              </span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Upload Your Photos
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            For the most accurate analysis, please upload clear, well-lit photos from the following angles.
            Make sure your face is clearly visible and in focus.
          </p>
        </div>

        {/* Photo Upload Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {photoSlots.map((slot, index) => (
            <div key={slot.id} className="bg-white rounded-2xl shadow-lg border-2 border-gray-200 overflow-hidden">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-lg">{slot.label}</h3>
                    <p className="text-sm text-gray-500">{slot.description}</p>
                  </div>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-bold">
                    {index + 1}
                  </div>
                </div>

                {/* Upload Area */}
                {!slot.preview ? (
                  <label className="block">
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFileChange(slot.id, e)}
                    />
                    <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 cursor-pointer hover:border-purple-400 hover:bg-purple-50 transition-all group">
                      <div className="flex flex-col items-center gap-3 text-center">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-purple-100 transition-colors">
                          <Upload className="w-8 h-8 text-gray-400 group-hover:text-purple-600" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-700">Click to upload</p>
                          <p className="text-sm text-gray-500">or drag and drop</p>
                        </div>
                      </div>
                    </div>
                  </label>
                ) : (
                  <div className="relative">
                    <img
                      src={slot.preview}
                      alt={slot.label}
                      className="w-full h-64 object-cover rounded-xl"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent rounded-xl"></div>
                    <button
                      onClick={() => removePhoto(slot.id)}
                      className="absolute top-2 right-2 w-8 h-8 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center transition-colors"
                      aria-label="Remove photo"
                    >
                      <X className="w-5 h-5" />
                    </button>
                    <div className="absolute bottom-2 left-2 right-2 flex items-center gap-2 text-white">
                      <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4" />
                      </div>
                      <span className="font-semibold">Uploaded</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Tips */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
          <h3 className="font-bold text-blue-900 mb-3 flex items-center gap-2">
            <Camera className="w-5 h-5" />
            Photo Tips for Best Results
          </h3>
          <ul className="space-y-2 text-blue-800">
            <li className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2"></div>
              <span>Use natural lighting or soft indoor lighting</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2"></div>
              <span>Keep a neutral expression with your mouth closed</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2"></div>
              <span>Remove glasses and tie back hair to show your full face</span>
            </li>
            <li className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2"></div>
              <span>Ensure photos are clear, in focus, and high resolution</span>
            </li>
          </ul>
        </div>

        {/* Analyze Button */}
        <div className="flex justify-center">
          <button
            onClick={handleAnalyze}
            disabled={!canAnalyze || isAnalyzing}
            className={`
              px-10 py-5 rounded-full font-bold text-lg shadow-xl transition-all flex items-center gap-3
              ${canAnalyze && !isAnalyzing
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:shadow-2xl hover:scale-105'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }
            `}
          >
            {isAnalyzing ? (
              <>
                <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Processing...
              </>
            ) : (
              <>
                Analyze My Photos
                <ArrowRight className="w-6 h-6" />
              </>
            )}
          </button>
        </div>

        {!canAnalyze && (
          <p className="text-center text-gray-500 mt-4">
            Please upload all three photos to continue
          </p>
        )}
      </main>
    </div>
  );
}
