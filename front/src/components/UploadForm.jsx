import React, { useState } from 'react';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';

export default function UploadForm() {
  const [cv, setCv] = useState(null);
  const [jobDesc, setJobDesc] = useState('');
  const [email, setEmail] = useState('');
  const [mailPreview, setMailPreview] = useState('');
  const [editing, setEditing] = useState(false);

  const handleFileChange = (e) => {
    setCv(e.target.files[0]);
  };

  const handlePreview = async () => {
    if (!cv || !jobDesc) return toast.error("Please upload CV and provide job description.");
    try {
      const formData = new FormData();
      formData.append('cv', cv);
      formData.append('jobDescription', jobDesc);

      const { data } = await axios.post('http://localhost:5000/api/send/preview', formData);

      if (data.email) {
        setEmail(data.email);
        setMailPreview(data.message);
        setEditing(true);
      } else {
        toast.error("Email not detected. Please enter it manually.");
      }
    } catch (err) {
      toast.error("Error generating preview.");
    }
  };

  const handleSubmit = async () => {
    if (!cv || !email || !mailPreview) return toast.error("Missing fields.");
    try {
      const formData = new FormData();
      formData.append('cv', cv);
      formData.append('jobDescription', jobDesc);
      formData.append('email', email);
      formData.append('message', mailPreview);

      await axios.post('http://localhost:5000/api/send', formData);
      toast.success("Mail Sent Successfully");
      setEditing(false);
    } catch (err) {
      toast.error("Failed to send mail: " + err.response?.data?.message || err.message);
    }
  };

  return (
    <div className="bg-white shadow p-6 rounded-md w-full max-w-xl">
      <Toaster />
      <h2 className="text-2xl font-bold mb-4">Send CV</h2>
      <div className="space-y-4">
        <input type="file" accept="application/pdf" onChange={handleFileChange} className="w-full" />
        <textarea
          className="w-full p-2 border rounded"
          rows={4}
          placeholder="Enter job description"
          value={jobDesc}
          onChange={(e) => setJobDesc(e.target.value)}
        ></textarea>
        {editing && (
          <>
            <input
              type="email"
              placeholder="Email address"
              className="w-full p-2 border rounded"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <textarea
              className="w-full p-2 border rounded"
              rows={6}
              value={mailPreview}
              onChange={(e) => setMailPreview(e.target.value)}
            ></textarea>
            <button onClick={handleSubmit} className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
              Submit
            </button>
          </>
        )}
        {!editing && (
          <button onClick={handlePreview} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Generate Preview
          </button>
        )}
      </div>
    </div>
  );
}
