import React from 'react'

const Courses = () => {
  const courses = [
    {
      id: 1,
      icon: 'file-alt',
      title: 'Resume Writing 101',
      description: 'Learn to create compelling resumes that get noticed',
      duration: '20 min',
      rating: '4.8'
    },
    {
      id: 2,
      icon: 'envelope',
      title: 'Professional Communication',
      description: 'Master the art of internship emails and networking',
      duration: '15 min',
      rating: '4.9'
    },
    {
      id: 3,
      icon: 'table',
      title: 'Excel for Interns',
      description: 'Essential Excel skills every intern should know',
      duration: '25 min',
      rating: '4.7'
    },
    {
      id: 4,
      icon: 'users',
      title: 'Team Collaboration',
      description: 'Learn effective teamwork in professional settings',
      duration: '18 min',
      rating: '4.6'
    }
  ]

  const startCourse = (courseTitle) => {
    alert(`Starting course: ${courseTitle}\n\nYou will be redirected to the learning module.\n\nCourse features:\n• Interactive content\n• Progress tracking\n• Certificate upon completion`)
  }

  return (
    <section id="courses" className="courses">
      <div className="container">
        <h2>Skill Bridge Courses</h2>
        
        <div className="courses-grid">
          {courses.map(course => (
            <CourseCard 
              key={course.id} 
              course={course} 
              onStart={startCourse}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

const CourseCard = ({ course, onStart }) => {
  return (
    <div className="course-card">
      <div className="course-icon">
        <i className={`fas fa-${course.icon}`}></i>
      </div>
      
      <h3>{course.title}</h3>
      <p>{course.description}</p>
      
      <div className="course-meta">
        <span><i className="fas fa-clock"></i> {course.duration}</span>
        <span><i className="fas fa-star"></i> {course.rating}</span>
      </div>
      
      <button 
        className="btn btn-outline"
        onClick={() => onStart(course.title)}
      >
        Start Course
      </button>
    </div>
  )
}

export default Courses