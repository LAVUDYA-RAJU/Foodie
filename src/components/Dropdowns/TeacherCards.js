import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import img21 from '../../Assets/img21.jpg';
import img22 from '../../Assets/img22.jpg';
import img23 from '../../Assets/img23.jpg';
import img24 from '../../Assets/img24.jpg';
import img25 from '../../Assets/img25.jpg';
import img26 from '../../Assets/img26.jpg';
import img27 from '../../Assets/img27.jpg';
import img28 from '../../Assets/img28.jpg';
import './TeacherCards.css';
import Headernav from '../Mainpage/Headernav';

const ItemCards = () => {
  const items = [
    { name: 'Mr. John', image: img21, description: 'Introduction to SQL and Database Management. Learn how to design, query, and manage databases efficiently. Gain practical skills for real-world database applications.' },
    { name: 'Miss Janu', image: img22, description: 'Introduction to Cyber Security. Understand the fundamentals of protecting systems and data from cyber threats. Explore concepts like encryption,  and threat analysis.' },
    { name: 'M. Manu', image: img23, description: 'Python Programming. Dive into Python, a versatile and powerful programming language. Master key concepts including data structures,  and application development.' },
    { name: 'L. Vishnu', image: img24, description: 'Java Programming. Get to grips with Java, one of the most widely used programming languages. Learn object-oriented programming,  and understand Java’s ecosystem.' },
    { name: 'Dr. A. Smith', image: img25, description: 'Advanced Algorithms. Explore complex algorithms and data structures essential for solving advanced computing problems. Focus on algorithmic efficiency and optimization techniques.' },
    { name: 'Ms. Lara', image: img26, description: 'Data Structures. Learn about various data structures such as arrays, linked lists, trees, and graphs. Understand their importance in optimizing and solving computational problems.' },
    { name: 'Mis Yoshitha', image: img27, description: 'Machine Learning. Discover the principles of machine learning, including supervised and unsupervised learning techniques. Apply algorithms to create intelligent systems and data-driven models.' },
    { name: 'Mrs. Lee', image: img28, description: 'Web Development. Learn how to build and maintain websites and web applications. Covers front-end technologies like JavaScript, and back-end development with frameworks and databases.' },
  ];

  return (
    <div>
     <Headernav/> <br /><br />
    <div className="item-cards-container mt-5">
      {items.map((item, index) => (
        <div className="item-card" key={index}>
          <img src={item.image} className="item-image" alt={item.name} />
          <div className="item-details">
            <h5 className="item-title">{item.name}</h5>
            <p className="item-description">{item.description}</p>
            <a href="#" className="btn item-button">Attend Demo</a>
          </div>
        </div>
      ))}
    </div>
    </div>
  );
};

export default ItemCards;
