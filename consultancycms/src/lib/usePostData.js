import { useState } from 'react';
import axios from 'axios';

const usePostData = () => {
  const [load, setLoad] = useState(false);
  const [error, setError] = useState(null);
  const [response, setResponse] = useState(null);

  const postData = async (endpoint, data) => {
    try {
      setLoad(true);
      setError(null);
      const result = await axios.post(
        `YOUR_BASE_API_URL/${endpoint}`, // Replace with your API base URL
        data,
        {
          headers: {
            Authorization: `Bearer YOUR_ACCESS_TOKEN`, // Add if needed
            'Content-Type': 'application/json',
          },
        }
      );
      setResponse(result.data);
      return result.data;
    } catch (err) {
      setError(err);
      console.error('Error posting data:', err);
      throw err;
    } finally {
      setLoad(false);
    }
  };

  const reset = () => {
    setError(null);
    setResponse(null);
  };

  return { postData, load, error, response, reset };
};

export default usePostData;