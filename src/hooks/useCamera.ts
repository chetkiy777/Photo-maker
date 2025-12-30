import { useState, useCallback, useRef } from 'react';

export const useCamera = () => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [error, setError] = useState<string | null>(null);

    const startCamera = useCallback(async () => {
        try {
            const constraints = {
                video: { facingMode: { ideal: 'environment' }, width: { ideal: 1920 } },
                audio: false,
            };
            const newStream = await navigator.mediaDevices.getUserMedia(constraints);
            setStream(newStream);
            if (videoRef.current) videoRef.current.srcObject = newStream;
            setError(null);
        } catch (err) {
            setError('Camera access denied or not available');
        }
    }, []);

    const stopCamera = useCallback(() => {
        stream?.getTracks().forEach(track => track.stop());
        setStream(null);
    }, []);

    const capturePhoto = useCallback(async (): Promise<Blob | null> => {
        const video = videoRef.current;
        if (!video || !stream) return null;

        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(video, 0, 0);

        return new Promise((resolve) => {
            canvas.toBlob((blob) => resolve(blob), 'image/jpeg', 0.85);
        });
    }, [stream]);

    return { videoRef, startCamera, stopCamera, capturePhoto, error, isActive: !!stream };
};