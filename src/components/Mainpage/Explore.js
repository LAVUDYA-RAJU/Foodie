import React from 'react';
import student1 from '../../Assets/student1.jpg';
import student2 from '../../Assets/student2.png';
import student3 from '../../Assets/student3.jpg';
import student4 from '../../Assets/student4.jpg';
import student5 from '../../Assets/student5.jpg';
import student6 from '../../Assets/student6.jpg';
import student7 from '../../Assets/student7.jpg';
import student8 from '../../Assets/student8.jpg';
import student9 from '../../Assets/student9.jpg';
import student10 from '../../Assets/student10.jpg';
import india from '../../Assets/india.webp';
import england from '../../Assets/england.webp';
import russia from '../../Assets/russia.webp';
import japan from '../../Assets/japan.jpg';
import arab from '../../Assets/arab.jpg';
import hobbie1 from '../../Assets/cooking.jpeg';
import hobbie2 from '../../Assets/dance.jpg';
import hobbie3 from '../../Assets/drawing.jpg';
import hobbie4 from '../../Assets/game.webp';
import hobbie5 from '../../Assets/guitar.jpeg';
import hobbie6 from '../../Assets/Photography.jpg';
import hobbie7 from '../../Assets/yoga.jpg';
import hobbie8 from '../../Assets/trainer.jpg';
import hobbie9 from '../../Assets/keyboard.jpg';
import hobbie10 from '../../Assets/music.webp';
import './Explore.css';

const Explore = () => {
    return (
        <div className="explore-fullwidth-container">
            <div className="explore-section">
                <h2 className="explore-heading">Explore Categories</h2>
                <div className="explore-cards-row">
                    <div className="explore-card">
                        <img src={student1} alt="Class 9 Tuition" className="explore-image"/>
                        <div className="explore-card-body">
                            <p>Class 9 Tuition</p>
                        </div>
                    </div>
                    <div className="explore-card">
                        <img src={student2} alt="Class 10 Tuition" className="explore-image"/>
                        <div className="explore-card-body">
                            <p>Class 10 Tuition</p>
                        </div>
                    </div>
                    <div className="explore-card">
                        <img src={student3} alt="Class 11 Tuition" className="explore-image"/>
                        <div className="explore-card-body">
                            <p>Class 11 Tuition</p>
                        </div>
                    </div>
                    <div className="explore-card">
                        <img src={student4} alt="Class 12 Tuition" className="explore-image"/>
                        <div className="explore-card-body">
                            <p>Class 12 Tuition</p>
                        </div>
                    </div>
                    <div className="explore-card">
                        <img src={student5} alt="B-Tech Tuition" className="explore-image"/>
                        <div className="explore-card-body">
                            <p>B-Tech Tuition</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="explore-section">
                <div className="explore-cards-row">
                    <div className="explore-card">
                        <img src={student6} alt="Photography" className="explore-image"/>
                        <div className="explore-card-body">
                            <p>Photography</p>
                        </div>
                    </div>
                    <div className="explore-card">
                        <img src={student7} alt="Class 1-V Tuition" className="explore-image"/>
                        <div className="explore-card-body">
                            <p>Class 1-V Tuition</p>
                        </div>
                    </div>
                    <div className="explore-card">
                        <img src={student8} alt="Class 6 Tuition" className="explore-image"/>
                        <div className="explore-card-body">
                            <p>Class 6 Tuition</p>
                        </div>
                    </div>
                    <div className="explore-card">
                        <img src={student9} alt="Class 7 Tuition" className="explore-image"/>
                        <div className="explore-card-body">
                            <p>Class 7 Tuition</p>
                        </div>
                    </div>
                    <div className="explore-card">
                        <img src={student10} alt="Class 8 Tuition" className="explore-image"/>
                        <div className="explore-card-body">
                            <p>Class 8 Tuition</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="explore-section">
                <h4 className="explore-heading">Languages</h4>
                <div className="explore-cards-row">
                    <div className="explore-card">
                        <img src={india} alt="India" className="explore-image"/>
                        <div className="explore-card-body">
                            <p>India</p>
                        </div>
                    </div>
                    <div className="explore-card">
                        <img src={arab} alt="Arab" className="explore-image"/>
                        <div className="explore-card-body">
                            <p>Arab</p>
                        </div>
                    </div>
                    <div className="explore-card">
                        <img src={england} alt="England" className="explore-image"/>
                        <div className="explore-card-body">
                            <p>England</p>
                        </div>
                    </div>
                    <div className="explore-card">
                        <img src={russia} alt="Russia" className="explore-image"/>
                        <div className="explore-card-body">
                            <p>Russia</p>
                        </div>
                    </div>
                    <div className="explore-card">
                        <img src={japan} alt="Japan" className="explore-image"/>
                        <div className="explore-card-body">
                            <p>Japan</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="explore-section">
                <h2 className="explore-heading">Hobbies</h2>
                <div className="explore-cards-row">
                    <div className="explore-card">
                        <img src={hobbie1} alt="Cooking" className="explore-image"/>
                        <div className="explore-card-body">
                            <p>Cooking</p>
                        </div>
                    </div>
                    <div className="explore-card">
                        <img src={hobbie2} alt="Dance" className="explore-image"/>
                        <div className="explore-card-body">
                            <p>Dance</p>
                        </div>
                    </div>
                    <div className="explore-card">
                        <img src={hobbie3} alt="Drawing" className="explore-image"/>
                        <div className="explore-card-body">
                            <p>Drawing</p>
                        </div>
                    </div>
                    <div className="explore-card">
                        <img src={hobbie4} alt="Playing" className="explore-image"/>
                        <div className="explore-card-body">
                            <p>Playing</p>
                        </div>
                    </div>
                    <div className="explore-card">
                        <img src={hobbie5} alt="Guitar" className="explore-image"/>
                        <div className="explore-card-body">
                            <p>Guitar</p>
                        </div>
                    </div>
                </div>
                <div className="explore-cards-row">
                    <div className="explore-card">
                        <img src={hobbie6} alt="Photography" className="explore-image"/>
                        <div className="explore-card-body">
                            <p>Photography</p>
                        </div>
                    </div>
                    <div className="explore-card">
                        <img src={hobbie7} alt="Yoga" className="explore-image"/>
                        <div className="explore-card-body">
                            <p>Yoga</p>
                        </div>
                    </div>
                    <div className="explore-card">
                        <img src={hobbie8} alt="Physical Trainer" className="explore-image"/>
                        <div className="explore-card-body">
                            <p>Physical Trainer</p>
                        </div>
                    </div>
                    <div className="explore-card">
                        <img src={hobbie9} alt="Keyboard" className="explore-image"/>
                        <div className="explore-card-body">
                            <p>Keyboard</p>
                        </div>
                    </div>
                    <div className="explore-card">
                        <img src={hobbie10} alt="Singing" className="explore-image"/>
                        <div className="explore-card-body">
                            <p>Singing</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Explore;
