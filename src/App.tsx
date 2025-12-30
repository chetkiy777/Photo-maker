import { useState } from 'react';
import { CameraScreen } from './components/CameraScreen';
import { ReviewScreen } from './components/ReviewScreen';
import { useSession } from './hooks/useSession';
import "./App.css";

export default  function App  ()  {
    const [view, setView] = useState<'camera' | 'review'>('camera');
    const { photos, addPhoto, toggleSelect, clearSession, updatePhotoStatus } = useSession();

    const handleDone = () => {
        if (photos.length === 0) {
            alert('Please capture at least one photo before proceeding to review.');
            return;
        };

        setView('review');
    }

    const handleReset = () => {
        clearSession();
        setView('camera');
    };

    return (
        <div className="app">
            {view === 'camera' ? (
                <CameraScreen
                    onCapture={addPhoto}
                    onDone={handleDone}
                    count={photos.length}
                    lastPhotos={photos.slice(-5)}
                />
            ) : (
                <ReviewScreen
                    photos={photos}
                    onToggle={toggleSelect}
                    onUpdate={updatePhotoStatus}
                    onClear={handleReset}
                />
            )}
        </div>
    );
};