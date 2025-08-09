import React, { useState, useEffect } from 'react';

const JobApplicationForm = () => {
  const [cv, setCv] = useState(null);
  const [jobDescription, setJobDescription] = useState('');
  const [toEmail, setEmail] = useState('');
  const [preview, setPreview] = useState('');
  const [showPreview, setShowPreview] = useState(false);
  const [toast, setToast] = useState(null);

  const handlePreview = () => {
    if (!cv || !jobDescription || !toEmail) {
      setToast({ message: 'All fields are required', type: 'error' });
      return;
    }
    setPreview(`Subject: Job Application\nTo: ${toEmail}\n\nJob Description:\n${jobDescription}\n\nAttached: CV`);
    setShowPreview(true);
  };

  const handleSubmit = async () => {
    const formData = new FormData();
    formData.append('cv', cv);
    formData.append('jobDescription', jobDescription);
    formData.append('toEmail', toEmail);

    try {
      const response = await fetch('http://localhost:5000/api/send', {
        method: 'POST',
        body: formData,
      });
      const data = await response.text();
      if (response.ok) {
        setToast({ message: 'Mail Sent Successfully', type: 'success' });
        resetForm();
      } else {
        setToast({ message: `Failed: ${data}`, type: 'error' });
      }
    } catch (error) {
      setToast({ message: `Error: ${error.message}`, type: 'error' });
    }
  };

  const resetForm = () => {
    // setShowPreview(false);
    // setCv(null);
    // setJobDescription('');
    // setEmail('');
  };

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => setToast(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  return (
    <div className="bg-gray-900 h-100 min-h-screen w-full  flex items-center justify-center p-4">
      <div className="bg-white p-6 rounded-lg shadow-lg  w-3xl h-full">
        <h1 className="text-2xl font-bold text-gray-800 mb-4 text-center">Job Application</h1>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">CV (PDF)</label>
            <input
              type="file"
              accept=".pdf"
              onChange={(e) => setCv(e.target.files[0])}
              className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Job Description</label>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
              rows="4"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Recipient Email</label>
            <input
              type="email"
              value={toEmail}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
              placeholder="Enter email address"
            />
          </div>
          {!showPreview ? (
            <button
              type="button"
              onClick={handlePreview}
              className="w-full bg-blue-950 text-white py-2 rounded-md hover:bg-blue-700 cursor-pointer"
            >
              Preview
            </button>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Email Preview</label>
                <textarea
                  value={preview}
                  onChange={(e) => setPreview(e.target.value)}
                  className="mt-1 block w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  rows="6"
                />
              </div>
              <div className="flex space-x-2">
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="flex-1 bg-green-600 text-white py-2 rounded-md hover:bg-green-700"
                >
                  Submit
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 bg-gray-600 text-white py-2 rounded-md hover:bg-gray-700"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
          {toast && (
            <div className={`fixed bottom-4 right-4 p-3 rounded-md text-white ${
              toast.type === 'success' ? 'bg-green-600' : 'bg-red-600'
            }`}>
              {toast.message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobApplicationForm;