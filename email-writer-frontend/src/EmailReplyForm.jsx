import axios from 'axios';
import React, { useState } from 'react';

export default function EmailReplyForm() {
    const [emailContent, setEmailContent] = useState('');
    const [tone, setTone] = useState('formal');
    const [generatedReply, setGeneratedReply] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        setLoading(true)
        try {
            const response = await axios.post("http://localhost:8080/api/email/generate",{
                emailContent,
                tone
            })
            setGeneratedReply(typeof response.data === 'string' ? 
                response.data : JSON.stringify(response.data)
            )
        } catch (error) {
            
        } finally {
            setLoading(false)
        }
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(generatedReply);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="max-w-3xl mx-auto mt-10 p-6 bg-white shadow-md rounded-lg">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Email Reply Generator</h2>

            <label className="block text-gray-700 mb-2 font-medium">Paste the Email</label>
            <textarea
                className="w-full p-3 border border-gray-300 rounded-md mb-4 h-40 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter email content here..."
                value={emailContent}
                onChange={(e) => setEmailContent(e.target.value)}
            />

            <label className="block text-gray-700 mb-2 font-medium">Select Reply Tone</label>
            <select
                className="w-full p-3 border border-gray-300 rounded-md mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={tone}
                onChange={(e) => setTone(e.target.value)}
            >
                <option value="formal">Formal</option>
                <option value="casual">Casual</option>
                <option value="friendly">Friendly</option>
                <option value="professional">Professional</option>
                <option value="concise">Concise</option>
            </select>

            <button
                onClick={handleSubmit}
                disabled={!emailContent.trim() || loading}
                className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
                {loading ? 'Generating...' : 'Generate Reply'}
            </button>


            {
                generatedReply &&
                <div className="mt-6">
                    <h3 className="text-xl font-semibold mb-2 text-gray-800">Generated Reply:</h3>
                    <div className="bg-gray-100 p-4 rounded-md border border-gray-300 whitespace-pre-wrap min-h-30">
                        {generatedReply}
                    </div>
                </div>
            }

        </div>
    );
}
