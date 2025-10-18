// src/components/CertificateVerifier.js
import React, { useState } from 'react';

function CertificateVerifier() {
    const [certId, setCertId] = useState('');
    const [status, setStatus] = useState('idle'); // idle, loading, verified, invalid
    const [result, setResult] = useState(null);

    const generateRandomName = () => ['Rahul Kumar', 'Anjali Patel', 'Vikash Singh'][Math.floor(Math.random() * 3)];
    const generateRandomHash = () => '0x' + Math.random().toString(16).slice(2, 12);

    const handleVerify = () => {
        if (!certId) {
            alert('Please enter a certificate ID.');
            return;
        }
        setStatus('loading');
        setResult(null);

        setTimeout(() => {
            if (Math.random() > 0.3) {
                setStatus('verified');
                setResult({
                    student: generateRandomName(),
                    hash: generateRandomHash(),
                    time: new Date().toLocaleString()
                });
            } else {
                setStatus('invalid');
            }
        }, 1500);
    };

    return (
        <section id="certificates" className="verification-section">
            <div className="container">
                <h2>Blockchain Certificate Verification</h2>
                <p>Enter a certificate ID to verify its authenticity on the blockchain.</p>
                <div className="verify-form">
                    <input 
                        type="text" 
                        className="cert-input" 
                        placeholder="Enter Certificate ID"
                        value={certId}
                        onChange={(e) => setCertId(e.target.value)}
                    />
                    <button className="btn btn-primary" onClick={handleVerify}>Verify Now</button>
                </div>

                <div id="verificationResult">
                    {status === 'loading' && (
                        <div className="result-card" style={{ borderColor: '#fbbf24' }}>
                             <i className="fas fa-spinner fa-spin"></i>
                             <h4>Verifying Certificate...</h4>
                        </div>
                    )}
                    {status === 'verified' && result && (
                        <div className="result-card verified">
                            <i className="fas fa-check-circle"></i>
                            <h4>Certificate Verified</h4>
                            <p><strong>Student:</strong> {result.student}</p>
                            <p><strong>Blockchain Hash:</strong> {result.hash}</p>
                            <p><strong>Verification Time:</strong> {result.time}</p>
                        </div>
                    )}
                    {status === 'invalid' && (
                        <div className="result-card invalid">
                             <i className="fas fa-times-circle"></i>
                            <h4>Certificate Not Found</h4>
                            <p>The ID "{certId}" could not be verified.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}

export default CertificateVerifier;
