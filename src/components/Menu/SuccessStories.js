import React, { useEffect, useState } from 'react';
import './SuccessStories.css';
import Footer1 from './footer1';
import Headernav from '../Mainpage/Headernav';

const SuccessStories = () => {
  const [stories, setStories] = useState([]);

  useEffect(() => {
    const fetchStories = async () => {
      try {
        const response = await fetch('http://localhost:3002/api/successstories');
        if (!response.ok) {
          throw new Error('Failed to fetch stories');
        }
        const data = await response.json();
        console.log(data); // Log to check the structure
        setStories(data);
      } catch (error) {
        console.error('Error fetching success stories:', error);
      }
    };

    fetchStories();
  }, []);

  return (
    <>
      <Headernav /><br /><br /><br />
      <div className="success-stories">
        <h1>Success Stories on UrbanPro</h1>
        {stories.map((story, index) => (
          <div key={index} className="story">
            {/* Update image source */}
            <img src={`http://localhost:3002/${story.Photo}`} alt={story.Honor} />
            <div className="story-content">
              <h2 style={{ color: 'orange' }}>{story.Honor}</h2>
              <p>{story.Announcement}</p>
            </div>
          </div>
        ))}
      </div>
      <Footer1 />
    </>
  );
};

export default SuccessStories;
