import { useEffect, useState } from 'react';
import { useCamera } from '../hooks/useCamera';
import type { PhotoItem } from '../types';

type Props = {
    onCapture: (blob: Blob) => void;
    onDone: () => void;
    count: number;
    lastPhotos?: PhotoItem[];
};

export const CameraScreen = ({ onCapture, onDone, count, lastPhotos = [] }: Props) => {
    const { videoRef, startCamera, stopCamera, capturePhoto, error } = useCamera();
    const [photos, setPhotos] = useState<PhotoItem[]>(() => [...lastPhotos]);
    const [isCapturing, setIsCapturing] = useState(false);

    useEffect(() => {
        startCamera();
        return () => stopCamera();
    }, [startCamera, stopCamera]);

    useEffect(() => {
        setPhotos(lastPhotos);
    }, [lastPhotos]);

    const handleCapture = async () => {
        if (isCapturing) return;
        setIsCapturing(true);

        try {
            const blob = await capturePhoto();
            if (!blob) return;

            const newPhoto: PhotoItem = {
                id: crypto.randomUUID(),
                blob,
                previewUrl: URL.createObjectURL(blob),
                selected: true,
                status: 'idle',
                progress: 0
            };
            setPhotos(prev => [...prev, newPhoto]);

            // Защита: вызываем onCapture только с валидным Blob
            onCapture(blob);
        } finally {
            setIsCapturing(false);
        }
    };

    if (error) return <div className="error">{error}</div>;

    return (
        <div className="camera-container">
            <video ref={videoRef} autoPlay playsInline muted className="preview" />

            <div className="ui-overlay">
                <div className="counter">Photos: {count}</div>

                <div className="thumbnail-strip">
                    {photos.slice(-5).map(p => (
                        <img key={p.id} src={p.previewUrl} className="thumb" alt="preview" />
                    ))}
                </div>

                <div className="controls">
                    <button onClick={handleCapture} disabled={isCapturing} className="btn-capture" />
                    <button onClick={onDone} className="btn-done">Done</button>
                </div>
            </div>
        </div>
    );
};
