import React, { useState } from 'react'

const CertificateVerification = () => {
  const [certId, setCertId] = useState('')
  const [verificationResult, setVerificationResult] = useState(null)
  const [isVerifying, setIsVerifying] = useState(false)

  const verifyCertificate = (certId) => {
    setIsVerifying(true)
    
    setTimeout(() => {
      const isValid = Math.random() > 0.3
      
      if (isValid) {
        setVerificationResult({
          type: 'verified',
          student: generateRandomName(),
          company: generateRandomCompany(),
          duration: generateRandomDuration(),
          hash: `0x${generateRandomHash()}`
        })
      } else {
        setVerificationResult({
          type: 'invalid',
          certId
        })
      }
      setIsVerifying(false)
    }, 1500)
  }

  const handleVerify = () => {
    if (certId.trim()) {
      verifyCertificate(certId.trim())
    } else {
      alert('Please enter a certificate ID')
    }
  }

  return (
    <section id="certificates" className="certificates">
      <div className="container">
        <h2>Blockchain Certificate Verification</h2>
        <div className="certificate-container">
          <div className="certificate-verify">
            <h3>Verify Certificate</h3>
            <div className="verify-form">
              <input
                type="text"
                placeholder="Enter Certificate ID"
                className="cert-input"
                value={certId}
                onChange={(e) => setCertId(e.target.value)}
              />
              <button 
                className="btn btn-primary"
                onClick={handleVerify}
                disabled={isVerifying}
              >
                {isVerifying ? 'Verifying...' : 'Verify'}
              </button>
            </div>
            
            <div className="verification-result">
              {isVerifying && <VerificationLoading />}
              {verificationResult && !isVerifying && (
                <VerificationResult result={verificationResult} />
              )}
            </div>
          </div>
          
          <div className="certificate-features">
            <Feature 
              icon="shield-alt"
              title="Tamper-Proof"
              description="Stored on blockchain for maximum security"
            />
            <Feature 
              icon="globe"
              title="Global Verification"
              description="Verify from anywhere in the world"
            />
            <Feature 
              icon="clock"
              title="Instant Results"
              description="Get verification results in seconds"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

const Feature = ({ icon, title, description }) => (
  <div className="feature">
    <i className={`fas fa-${icon}`}></i>
    <h4>{title}</h4>
    <p>{description}</p>
  </div>
)

const VerificationLoading = () => (
  <div className="result-card" style={{ borderColor: '#fbbf24', background: '#fffbeb' }}>
    <i className="fas fa-spinner fa-spin" style={{ color: '#fbbf24' }}></i>
    <h4>Verifying Certificate...</h4>
    <p>Please wait while we check the blockchain...</p>
  </div>
)

const VerificationResult = ({ result }) => {
  if (result.type === 'verified') {
    return (
      <div className="result-card verified">
        <i className="fas fa-check-circle"></i>
        <h4>Certificate Verified ✓</h4>
        <p><strong>Student:</strong> {result.student}</p>
        <p><strong>Company:</strong> {result.company}</p>
        <p><strong>Duration:</strong> {result.duration}</p>
        <p><strong>Blockchain Hash:</strong> {result.hash}</p>
        <p><strong>Verification Time:</strong> {new Date().toLocaleString()}</p>
      </div>
    )
  }

  return (
    <div className="result-card invalid" style={{ borderColor: '#ef4444', background: '#fef2f2' }}>
      <i className="fas fa-times-circle" style={{ color: '#ef4444' }}></i>
      <h4>Certificate Not Found ✗</h4>
      <p>The certificate ID "{result.certId}" could not be verified on the blockchain.</p>
      <p>Please check the ID and try again.</p>
    </div>
  )
}

// Helper functions
const generateRandomName = () => {
  const names = ['Priya Sharma', 'Rahul Kumar', 'Anjali Patel', 'Vikash Singh', 'Neha Gupta']
  return names[Math.floor(Math.random() * names.length)]
}

const generateRandomCompany = () => {
  const companies = ['Tech Solutions Inc.', 'Digital Innovations Ltd.', 'StartUp Hub', 'Future Tech Corp.', 'CodeCraft Studios']
  return companies[Math.floor(Math.random() * companies.length)]
}

const generateRandomDuration = () => {
  const durations = ['June 2024 - August 2024', 'January 2024 - March 2024', 'September 2024 - November 2024', 'April 2024 - June 2024']
  return durations[Math.floor(Math.random() * durations.length)]
}

const generateRandomHash = () => {
  return Math.random().toString(16).substring(2, 10) + Math.random().toString(16).substring(2, 10)
}

export default CertificateVerification