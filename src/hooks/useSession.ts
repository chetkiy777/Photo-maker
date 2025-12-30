import { useState, useCallback } from 'react';
import type {PhotoItem} from "../types.ts";

export const useSession = () => {
    const [photos, setPhotos] = useState<PhotoItem[]>([]);

    // Добавление нового фото в сессию
    const addPhoto = useCallback((blob: Blob) => {
        const photo: PhotoItem = {
            id: crypto.randomUUID(),
            blob: blob,
            previewUrl: URL.createObjectURL(blob), // Создаем временную ссылку
            selected: true,
            status: 'idle',
            progress: 0,
        };
        setPhotos((prev) => [...prev, photo]);
    }, []);

    // Переключение выбора (checkbox)
    const toggleSelect = useCallback((id: string) => {
        setPhotos((prev) =>
            prev.map((p) => (p.id === id ? { ...p, selected: !p.selected } : p))
        );
    }, []);

    // Очистка всей сессии с правильным освобождением памяти
    const clearSession = useCallback(() => {
        photos.forEach((p) => {
            URL.revokeObjectURL(p.previewUrl); // ОЧЕНЬ ВАЖНО: предотвращаем утечку памяти
        });
        setPhotos([]);
    }, [photos]);

    // Обновление статуса загрузки (используется в ReviewScreen)
    const updatePhotoStatus = useCallback((id: string, updates: Partial<PhotoItem>) => {
        setPhotos((prev) =>
            prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
        );
    }, []);

    return {
        photos,
        addPhoto,
        toggleSelect,
        clearSession,
        updatePhotoStatus,
    };
};