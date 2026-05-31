// reelpreview.jsx
import React, { useRef } from 'react';

const ReelPreview = ({ src }) => {
  const videoRef = useRef(null);

  return (
    <div style={{ position: 'relative', maxWidth: '400px', margin: '0 auto' }}>
      <video
        ref={videoRef}
        src={src}
        controls
        controlsList="nodownload"
        disablePictureInPicture
        style={{ width: '100%', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}
        onContextMenu={(e) => e.preventDefault()}
        preload="auto"
      >
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default ReelPreview;