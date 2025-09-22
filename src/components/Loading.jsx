import React from 'react';

const Loading = () => {
  return (
      <div className="fixed inset-0 bg-white bg-opacity-80 flex justify-center items-center z-50">
      <div className="w-16 h-16 bg-purple-500 animate-spin"></div>
    </div>
  );
};

export default Loading;
