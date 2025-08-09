// src/components/MailPreview.js
import React from 'react';

const MailPreview = () => {
  return (
    <div className="bg-white shadow-md rounded p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Mail Preview</h2>
      <div className="border border-gray-200 rounded p-4 bg-gray-50 space-y-2">
        <p><span className="font-bold">To:</span> example@example.com</p>
        <p><span className="font-bold">Subject:</span> Application for [Job Title]</p>
        <div className="mt-2">
          <p>Hello,</p>
          <p className="mt-2">
            Please find attached my CV for your consideration regarding the [Job Title] position.
          </p>
          <p className="mt-2">Best regards,<br />[Your Name]</p>
        </div>
      </div>
    </div>
  );
};

export default MailPreview;
