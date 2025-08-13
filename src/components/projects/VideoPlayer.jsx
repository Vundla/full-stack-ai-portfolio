// src/components/projects/VideoPlayer.jsx
import React from 'react';

const VideoPlayer = ({ videoSrc }) => {
  if (!videoSrc) {
    return <div className="video-placeholder">Upload a demo video</div>;
  }

  return (
    <div className="video-player-wrapper">
      <video controls width="100%">
        <source src={videoSrc} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default VideoPlayer;
