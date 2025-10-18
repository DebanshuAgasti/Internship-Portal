// src/components/SkillsInput.js
import React, { useState } from 'react';

function SkillsInput({ skills, setSkills }) {
    const [input, setInput] = useState('');

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const trimmed = input.trim();
            if (trimmed && !skills.includes(trimmed)) {
                setSkills([...skills, trimmed]);
                setInput('');
            }
        }
    };

    const removeSkill = (skillToRemove) => {
        setSkills(skills.filter(s => s !== skillToRemove));
    };

    return (
        <div>
            <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Add a skill and press Enter"
                className="skills-input"
            />
            <div id="skillsTags">
                {skills.map(skill => (
                    <span key={skill} className="skill-tag">
                        {skill} <i className="fas fa-times" onClick={() => removeSkill(skill)}></i>
                    </span>
                ))}
            </div>
        </div>
    );
}

export default SkillsInput;
