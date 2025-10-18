// src/components/Courses.js
import React from 'react';

function Courses() {
    const startCourse = (title) => {
        alert(`Starting course: ${title}`);
    };

    return (
        <section id="courses" className="courses-section">
            <div className="container">
                <h2>Bridge Courses for Skill Development</h2>
                <div className="course-grid">
                    <div className="course-card">
                        <h3>Resume Building Masterclass</h3>
                        <p>Learn to create compelling resumes that get noticed.</p>
                        <button className="btn" onClick={() => startCourse('Resume Building')}>Start Course</button>
                    </div>
                    <div className="course-card">
                        <h3>Networking & Email Etiquette</h3>
                        <p>Master the art of internship emails and networking.</p>
                        <button className="btn" onClick={() => startCourse('Networking')}>Start Course</button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Courses;
