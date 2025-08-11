import React from 'react';

export default function ConnectSlack() {
  const handleConnect = () => {
    window.location.href = `${import.meta.env.VITE_API_URL}/api/slack/oauth`;
  };

  return (
    <div className="text-center mt-10">
      <h1 className="text-2xl font-bold mb-4">Connect Slack Workspace</h1>
      <button onClick={handleConnect} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
        Connect to Slack
      </button>
    </div>
  );
}
