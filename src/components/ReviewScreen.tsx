import { useRef } from 'react';
import type {PhotoItem} from "../types.ts";
import { X, Upload, RotateCcw, Trash2 } from 'lucide-react'; // Для иконок (npm install lucide-react)

interface Props {
    photos: PhotoItem[];
    onToggle: (id: string) => void;
    onUpdate: (id: string, updates: Partial<PhotoItem>) => void;
    onClear: () => void;
}

export const ReviewScreen = ({ photos, onToggle, onUpdate, onClear }: Props) => {
    // Храним контроллеры в useRef, чтобы они не сбрасывались при ререндере
    const abortControllers = useRef<Record<string, AbortController>>({});

    const uploadSingleFile = async (photo: PhotoItem) => {
        // Создаем новый контроллер для этого конкретного файла
        const controller = new AbortController();
        abortControllers.current[photo.id] = controller;

        onUpdate(photo.id, { status: 'uploading', progress: 0 });

        try {
            // Имитация загрузки (Mock Upload)
            // В реальном проекте здесь был бы fetch('/upload', { signal: controller.signal, ... })
            for (let p = 0; p <= 100; p += 10) {
                if (controller.signal.aborted) return;

                await new Promise((resolve, reject) => {
                    const timeout = setTimeout(resolve, 300);
                    controller.signal.addEventListener('abort', () => {
                        clearTimeout(timeout);
                        reject(new Error('Aborted'));
                    });
                });

                onUpdate(photo.id, { progress: p });
            }

            onUpdate(photo.id, { status: 'success', progress: 100 });
        } catch (err: any) {
            if (err.message !== 'Aborted') {
                onUpdate(photo.id, { status: 'error' });
            }
        } finally {
            delete abortControllers.current[photo.id];
        }
    };

    const handleUploadSelected = () => {
        photos
            .filter((p) => p.selected && p.status !== 'success' && p.status !== 'uploading')
            .forEach(uploadSingleFile);
    };

    const cancelUpload = (id: string) => {
        abortControllers.current[id]?.abort();
        onUpdate(id, { status: 'idle', progress: 0 });
    };

    return (
        <div className="review-container">
            <header className="review-header">
                <h2>Review Photos ({photos.length})</h2>
                <div className="header-actions">
                    <button onClick={handleUploadSelected} className="btn-primary">
                        <Upload size={18} /> Upload
                    </button>
                    <button onClick={onClear} className="btn-danger">
                        <Trash2 size={18} /> Clear All
                    </button>
                </div>
            </header>

            <div className="photo-grid">
                {photos.map((photo) => (
                    <div key={photo.id} className={`photo-card ${photo.status}`}>
                        <div className="image-wrapper">
                            <img
                                src={photo.previewUrl}
                                alt="Captured"
                                onClick={() => window.open(photo.previewUrl, '_blank')} // Простой Fullscreen
                            />
                            <input
                                type="checkbox"
                                checked={photo.selected}
                                disabled={photo.status === 'uploading' || photo.status === 'success'}
                                onChange={() => onToggle(photo.id)}
                                className="photo-checkbox"
                            />
                        </div>

                        {/* Статусы загрузки */}
                        <div className="status-overlay">
                            {photo.status === 'uploading' && (
                                <div className="upload-info">
                                    <div className="progress-bar">
                                        <div className="fill" style={{ width: `${photo.progress}%` }} />
                                    </div>
                                    <button onClick={() => cancelUpload(photo.id)} className="btn-cancel">
                                        <X size={14} /> Cancel
                                    </button>
                                </div>
                            )}

                            {photo.status === 'error' && (
                                <button onClick={() => uploadSingleFile(photo)} className="btn-retry">
                                    <RotateCcw size={14} /> Retry
                                </button>
                            )}

                            {photo.status === 'success' && (
                                <span className="badge-success">✓ Uploaded</span>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};