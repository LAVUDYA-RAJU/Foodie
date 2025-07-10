import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './FindD.css';

const suggestions = [
  'Guitar', 'Singing', 'Dance', 'Programming',
 'Tuition1', 'Tuition9', 'Class 6 Tuition',
  'Class 7 Tuition', 'Class 8 Tuition', 'Class 9 Tuition', 'Class 10 Tuition',
  'Class 11 Tuition', 'Class 12 Tuition', 'Spoken English', 'French Language',
  'Spanish Language', 'German Language', 'Hindi Language', 'IELTS', 'PTE',
  'TOEFL', 'Yoga', 'Java', 'Python', 'CA', 'EE', 'Class l-V Tuition',
  'BCom Tuition', 'BTech Tuition'
];

const routeMap = {
  'French Language': '/french', 'Spanish Language': '/spanish',
  'German Language': '/german', 'Hindi Language': '/hindi',
  'Spoken English': '/spokenenglish', 'Class 12 Tuition': '/tuition12',
  'Class 11 Tuition': '/tuition11', 'Class 10 Tuition': '/tuition10',
  'Class 9 Tuition': '/tuition9', 'Class 8 Tuition': '/tuition8',
  'Class 7 Tuition': '/tuition7', 'Class 6 Tuition': '/tuition6',
  'Java': '/java', 'Python': '/python', 'CA': '/btechtuition', 'EE': '/ee',
  'Singing': '/singing', 'Yoga': '/yoga', 'Dance': '/dance', 'Guitar': '/guitar',
  'Class l-V Tuition': '/class1', 'BCom Tuition': '/bcomtuition',
  'BTech Tuition': '/btechtuition', 'PTE': '/pte', 'IELTS': '/ielts', 'TOEFL': '/toefl'
};

const Find = () => {
  const [inputValue, setInputValue] = useState('');
  const [filteredSuggestions, setFilteredSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    setFilteredSuggestions(
      value
        ? suggestions.filter(suggestion => suggestion.toLowerCase().startsWith(value.toLowerCase()))
        : []
    );
    setShowSuggestions(value.length > 0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const route = routeMap[inputValue] || `/tuition/${inputValue.toLowerCase().replace(/\s+/g, '-')}`;
    navigate(route);
  };

  return (
    <div className="find-container">
      <h2 className="find-heading">What do you want to learn?</h2>
      <form className="find-search-form" onSubmit={handleSubmit}>
        <div className="find-input-container">
          <input
            className="find-search-input"
            type="text"
            placeholder="Guitar, Dance, etc."
            value={inputValue}
            onChange={handleChange}
          />
          {showSuggestions && (
            <ul className="find-suggestions">
              {filteredSuggestions.map((suggestion, index) => (
                <li
                  key={index}
                  className="find-suggestion"
                  onClick={() => { setInputValue(suggestion); setShowSuggestions(false); }}
                >
                  {suggestion}
                </li>
              ))}
            </ul>
          )}
        </div>
        <button className="find-submit-button" type="submit">FIND</button>
      </form>
    </div>
  );
};

export default Find;
