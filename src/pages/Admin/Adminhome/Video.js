import React, { useState, useEffect } from 'react';
import axios from 'axios';

const VideoComponent = () => {
  const [videoSrc, setVideoSrc] = useState('');
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchVideoUrl = async () => {
      try {
        const response = await axios.get('http://localhost:3002/api/CourseTable1');
        
        if (response.data.length > 0) {
         
          setVideoSrc(`http://localhost:3002${response.data[0].Vedio}`);
        } else {
          setError('No videos found');
        }
      } catch (err) {
        console.error('Error fetching video URL:', err);
        setError('Error loading video. Please try again later.');
      }
    };

    fetchVideoUrl();
  }, []);


  const containerStyle = {
    display: 'flex',
    justifyContent: 'center', 
    margin: '20px', 
  };

  const videoStyle = {
    border: '1px solid #ddd', 
    borderRadius: '8px', 
  };

  return (
    <div>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      {videoSrc && (
        <div style={containerStyle}>
          <video width="360" height="250" controls style={videoStyle}>
            <source src={videoSrc} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      )}
    </div>
  );
};

export default VideoComponent;
