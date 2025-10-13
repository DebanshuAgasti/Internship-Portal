const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());

app.use(express.json());


app.use(express.static(path.join(__dirname, 'Frontend')));

/* --- Mock Database / Data Store ---
// In a real application, this data would come from a database (e.g., MongoDB, PostgreSQL).
const mockInternships = [
    {
        title: 'Full Stack Developer Intern',
        company: 'TechStart Solutions',
        duration: '6 months',
        match: '92%',
        requiredSkills: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
        description: 'Join our team to build and maintain modern web applications using the MERN stack.'
    },
    {
        title: 'Data Science Intern',
        company: 'Analytics Pro',
        duration: '4 months',
        match: '88%',
        requiredSkills: ['Python', 'Machine Learning', 'SQL', 'Pandas'],
        description: 'Work on exciting predictive analytics projects and gain hands-on experience with data modeling.'
    },
    {
        title: 'Mobile App Developer',
        company: 'AppCraft Studios',
        duration: '3 months',
        match: '85%',
        requiredSkills: ['React Native', 'JavaScript', 'Mobile UI', 'Firebase'],
        description: 'Help us create beautiful and functional cross-platform mobile applications for our clients.'
    },
    {
        title: 'Cloud DevOps Intern',
        company: 'InfraCloud',
        duration: '5 months',
        match: '82%',
        requiredSkills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD'],
        description: 'Learn to manage and scale cloud infrastructure using modern DevOps practices.'
    }
];
*/

// --- API Endpoints ---

/**
 * @route   POST /api/recommendations
 * @desc    Generate internship recommendations based on user profile
 * @access  Public
 */
app.post('/api/recommendations', (req, res) => {
    const { course, skills, interests } = req.body;

    // Basic validation
    if (!course || !skills || skills.length === 0) {
        return res.status(400).json({ msg: 'Please provide course and at least one skill.' });
    }

    console.log('Received recommendation request:', { course, skills, interests });

    // Server-side filtering logic (moved from the client)
    const filteredInternships = mockInternships.filter(internship =>
        // Check if any of the internship's required skills match any of the user's skills
        internship.requiredSkills.some(requiredSkill =>
            skills.some(userSkill =>
                userSkill.toLowerCase().includes(requiredSkill.toLowerCase()) ||
                requiredSkill.toLowerCase().includes(userSkill.toLowerCase())
            )
        )
    );

    // If no matches are found, return the first two internships as a default
    const recommendations = filteredInternships.length > 0 ? filteredInternships : mockInternships.slice(0, 2);
    
    res.json(recommendations);
});

/**
 * @route   POST /api/verify-certificate
 * @desc    Simulate blockchain certificate verification
 * @access  Public
 */
app.post('/api/verify-certificate', (req, res) => {
    const { certId } = req.body;

    if (!certId) {
        return res.status(400).json({ msg: 'Certificate ID is required.' });
    }

    // Simulate network delay for verification
    setTimeout(() => {
        const isValid = Math.random() > 0.3; // 70% chance of being valid

        if (isValid) {
            // Helper functions to generate random data for the response
            const generateRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];
            const names = ['Priya Sharma', 'Rahul Kumar', 'Anjali Patel', 'Vikash Singh'];
            const companies = ['Tech Solutions Inc.', 'Digital Innovations Ltd.', 'StartUp Hub'];
            const durations = ['June 2024 - Aug 2024', 'Jan 2024 - Mar 2024'];
            const hash = Math.random().toString(16).substring(2, 18);

            res.json({
                verified: true,
                student: generateRandom(names),
                company: generateRandom(companies),
                duration: generateRandom(durations),
                blockchainHash: `0x${hash}`,
                verificationTime: new Date().toLocaleString()
            });
        } else {
            res.status(404).json({
                verified: false,
                message: `The certificate ID "${certId}" could not be verified on the blockchain. Please check the ID and try again.`
            });
        }
    }, 1500);
});

/**
 * @route   POST /api/apply
 * @desc    Simulate applying to an internship
 * @access  Public
 */
app.post('/api/apply', (req, res) => {
    const { title } = req.body;
    if (!title) {
        return res.status(400).json({ msg: 'Internship title is required.' });
    }
    console.log(`Application received for: ${title}`);
    res.json({ success: true, message: `Application for "${title}" submitted successfully!` });
});

// --- Catch-all Route ---
app.get('/*splat', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// --- Start Server ---
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});