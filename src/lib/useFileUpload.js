import { useState } from 'react';
import axios from 'axios';

const useFileUpload = () => {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadedFile, setUploadedFile] = useState(null);

  const uploadFile = async (file, endpoint = 'fileupload') => {
    if (!file) return null;

    const formData = new FormData();
    formData.append('image', file); // Change 'image' to match your API

    try {
      setUploading(true);
      setUploadError(null);
      setUploadProgress(0);

      const result = await axios.post(
        `YOUR_BASE_API_URL/${endpoint}`, // Replace with your API base URL
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer YOUR_ACCESS_TOKEN`,
          },
          onUploadProgress: (progressEvent) => {
            const percentCompleted = Math.round(
              (progressEvent.loaded * 100) / progressEvent.total
            );
            setUploadProgress(percentCompleted);
          },
        }
      );

      setUploadedFile(result.data);
      return result.data;
    } catch (err) {
      setUploadError(err);
      console.error('File upload error:', err);
      throw err;
    } finally {
      setUploading(false);
      setTimeout(() => setUploadProgress(0), 1000);
    }
  };

  const resetUpload = () => {
    setUploading(false);
    setUploadError(null);
    setUploadProgress(0);
    setUploadedFile(null);
  };

  return {
    uploadFile,
    uploading,
    uploadError,
    uploadProgress,
    uploadedFile,
    resetUpload,
  };
};

export default useFileUpload;