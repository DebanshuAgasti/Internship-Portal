import { useState } from 'react'

export const useSkills = () => {
  const [skills, setSkills] = useState([])
  const [skillsInput, setSkillsInput] = useState('')

  const addSkill = (skill) => {
    setSkills(prev => [...prev, skill])
  }

  const removeSkill = (skillToRemove) => {
    setSkills(prev => prev.filter(skill => skill !== skillToRemove))
  }

  return {
    skills,
    addSkill,
    removeSkill,
    skillsInput,
    setSkillsInput
  }
}