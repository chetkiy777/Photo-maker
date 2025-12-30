export interface PhotoItem {
    id: string;
    blob: Blob;
    previewUrl: string;
    selected: boolean;
    status: 'idle' | 'uploading' | 'success' | 'error';
    progress: number;
}

export interface CameraScreenProps {
    onCapture: (blob: Blob) => void;
    onDone: () => void;
    count: number;
    lastPhotos: PhotoItem[];
};