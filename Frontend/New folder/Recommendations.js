// src/components/Recommendations.js
import React, { useState } from 'react';
import SkillsInput from './SkillsInput';

const mockInternships = [
    { title: 'Full Stack Developer Intern', company: 'TechStart Solutions', duration: '6 months', match: '92%', requiredSkills: ['JavaScript', 'React', 'Node.js'] },
    { title: 'Data Science Intern', company: 'Analytics Pro', duration: '4 months', match: '88%', requiredSkills: ['Python', 'Machine Learning', 'SQL'] },
];

function Recommendations() {
    const [course, setCourse] = useState('');
    const [interests, setInterests] = useState('');
    const [skills, setSkills] = useState([]);
    const [recommendations, setRecommendations] = useState([]);
    
    const applyToInternship = (title) => alert(`Application submitted for: ${title}`);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (course && skills.length > 0) {
            const filtered = mockInternships.filter(internship => 
                internship.requiredSkills.some(reqSkill => 
                    skills.some(userSkill => userSkill.toLowerCase().includes(reqSkill.toLowerCase()))
                )
            );
            setRecommendations(filtered.length > 0 ? filtered : mockInternships.slice(0, 1));
        } else {
            alert('Please select a course and add at least one skill.');
        }
    };

    return (
        <section id="recommendations">
            <div className="container">
                <h2>AI-Powered Recommendations</h2>
                <div className="recommendation-container">
                    <div className="student-profile">
                        <h3>Your Profile</h3>
                        <form className="profile-form" onSubmit={handleSubmit}>
                            <div className="form-group"><label>Your Course</label><input type="text" value={course} onChange={e => setCourse(e.target.value)} placeholder="e.g., Computer Science" /></div>
                            <div className="form-group"><label>Your Skills</label><SkillsInput skills={skills} setSkills={setSkills} /></div>
                            <div className="form-group"><label>Your Interests</label><textarea value={interests} onChange={e => setInterests(e.target.value)} placeholder="e.g., Web Development, AI"></textarea></div>
                            <button type="submit" className="btn btn-primary">Get Recommendations</button>
                        </form>
                    </div>
                    <div className="recommendations-display">
                        <h3>Top Matches for You</h3>
                        {recommendations.length === 0 && <p>Fill out your profile to see recommendations.</p>}
                        {recommendations.map(internship => (
                            <div key={internship.title} className="recommendation-card">
                                <div className="card-header"><h4>{internship.title}</h4><span className="match-score">{internship.match} Match</span></div>
                                <p><strong>Company:</strong> {internship.company}</p>
                                <p><strong>Duration:</strong> {internship.duration}</p>
                                <div className="required-skills">{internship.requiredSkills.map(skill => <span key={skill} className="skill-tag">{skill}</span>)}</div>
                                <button className="btn btn-outline" onClick={() => applyToInternship(internship.title)}>Apply Now</button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Recommendations;
