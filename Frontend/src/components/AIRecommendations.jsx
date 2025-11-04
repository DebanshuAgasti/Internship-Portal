import React, { useState } from 'react'
import { useSkills } from '../hooks/useSkills'

const AIRecommendations = () => {
  const { skills, addSkill, removeSkill, skillsInput, setSkillsInput } = useSkills()
  const [course, setCourse] = useState('')
  const [interests, setInterests] = useState('')
  const [recommendations, setRecommendations] = useState([])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (course && skills.length > 0) {
      generateRecommendations(course, skills, interests)
    } else {
      alert('Please select a course and add at least one skill.')
    }
  }

  const generateRecommendations = (course, skills, interests) => {
    const mockInternships = [
      {
        id: 1,
        title: 'Full Stack Developer Intern',
        company: 'TechStart Solutions',
        duration: '6 months',
        match: '92%',
        requiredSkills: ['JavaScript', 'React', 'Node.js'],
        description: 'Build modern web applications'
      },
      {
        id: 2,
        title: 'Data Science Intern',
        company: 'Analytics Pro',
        duration: '4 months',
        match: '88%',
        requiredSkills: ['Python', 'Machine Learning', 'SQL'],
        description: 'Work on predictive analytics projects'
      }
    ]

    const filteredInternships = mockInternships.filter(internship =>
      internship.requiredSkills.some(skill =>
        skills.some(userSkill =>
          userSkill.toLowerCase().includes(skill.toLowerCase()) ||
          skill.toLowerCase().includes(userSkill.toLowerCase())
        )
      )
    )

    setRecommendations(filteredInternships.length > 0 ? filteredInternships : mockInternships.slice(0, 2))
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      if (skillsInput.trim() && !skills.includes(skillsInput.trim())) {
        addSkill(skillsInput.trim())
        setSkillsInput('')
      }
    }
  }

  return (
    <section id="recommendations" className="recommendations">
      <div className="container">
        <h2>AI-Powered Internship Recommendations</h2>
        <div className="recommendation-container">
          <div className="student-profile">
            <h3>Build Your Profile</h3>
            <form className="profile-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="course">Course</label>
                <select 
                  id="course" 
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                >
                  <option value="">Select Course</option>
                  <option value="bsc-cs">B.Sc. Computer Science</option>
                  <option value="btech-it">B.Tech IT</option>
                  <option value="bca">BCA</option>
                  <option value="mca">MCA</option>
                </select>
              </div>
              
              <div className="form-group">
                <label htmlFor="skills">Skills</label>
                <div className="skills-input">
                  <input
                    type="text"
                    id="skills"
                    placeholder="Type skills and press Enter"
                    value={skillsInput}
                    onChange={(e) => setSkillsInput(e.target.value)}
                    onKeyPress={handleKeyPress}
                  />
                  <div className="skills-tags">
                    {skills.map((skill, index) => (
                      <span key={index} className="skill-tag">
                        {skill} 
                        <i 
                          className="fas fa-times" 
                          onClick={() => removeSkill(skill)}
                        ></i>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="form-group">
                <label htmlFor="interests">Interests</label>
                <textarea 
                  id="interests"
                  rows="3"
                  placeholder="Describe your interests..."
                  value={interests}
                  onChange={(e) => setInterests(e.target.value)}
                ></textarea>
              </div>
              
              <button type="submit" className="btn btn-primary">
                Get Recommendations
              </button>
            </form>
          </div>
          
          <div className="recommendations-display">
            <h3>Recommended Internships</h3>
            <div className="recommendation-cards">
              {recommendations.map(internship => (
                <RecommendationCard 
                  key={internship.id} 
                  internship={internship} 
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const RecommendationCard = ({ internship }) => {
  const applyToInternship = (title) => {
    alert(`Application submitted for: ${title}\n\nNext steps:\n1. Complete your profile\n2. Upload your resume\n3. Wait for employer response`)
  }

  return (
    <div className="recommendation-card">
      <div className="card-header">
        <h4>{internship.title}</h4>
        <span className="match-score">{internship.match} Match</span>
      </div>
      <p><strong>Company:</strong> {internship.company}</p>
      <p><strong>Duration:</strong> {internship.duration}</p>
      <p><strong>Description:</strong> {internship.description}</p>
      <div className="required-skills">
        {internship.requiredSkills.map((skill, index) => (
          <span key={index} className="skill-tag">{skill}</span>
        ))}
      </div>
      <button 
        className="btn btn-outline"
        onClick={() => applyToInternship(internship.title)}
      >
        Apply Now
      </button>
    </div>
  )
}

export default AIRecommendations