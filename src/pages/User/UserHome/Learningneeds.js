import React from 'react';
import { Card, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

const LearningNeedsCard = ({ title, description, action }) => (
  <Card style={{ width: '18rem', margin: '10px' }}>
    <Card.Body>
      <Card.Title style={{fontWeight:"bold"}}>{title}</Card.Title>
      <Card.Text>
        {description}
      </Card.Text>
      {action && <Button variant="primary">{action}</Button>}
    </Card.Body>
  </Card>
);

const LearningNeedsList = () => {
  const learningNeeds = [
    {
      title: 'Improve Math Skills',
      description: 'Focus on algebra and geometry. Practice problem-solving techniques.',
      action: 'Learn More'
    },
    {
      title: 'Enhance Reading Comprehension',
      description: 'Read various genres and practice summarizing key points.',
      action: 'Get Tips'
    },
    {
      title: 'Develop Writing Abilities',
      description: 'Practice writing essays and creative pieces. Focus on grammar and structure.',
      action: 'Start Writing'
    },
    {
      title: 'Expand Vocabulary',
      description: 'Learn new words daily and use them in sentences.',
      action: 'Expand Vocabulary'
    }
  ];

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap' }}>
      {learningNeeds.map((need, index) => (
        <LearningNeedsCard
          key={index}
          title={need.title}
          description={need.description}
          action={need.action}
        />
      ))}
    </div>
  );
};

export default LearningNeedsList;
