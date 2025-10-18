// src/components/WhatsAppButton.js
import React from 'react';

function WhatsAppButton() {
    const showWhatsAppInfo = () => {
        alert('WhatsApp Integration:\n\n• Apply via WhatsApp: +91-98765-43210\n• Track status via SMS\n• Get updates without internet');
    };

    return (
        <button className="whatsapp-button" onClick={showWhatsAppInfo}>
            <i className="fab fa-whatsapp"></i> WhatsApp Support
        </button>
    );
}

export default WhatsAppButton;
