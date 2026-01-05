import { useState } from 'react';
import axios from 'axios';

const usePatchData = () => {
  const [load, setLoad] = useState(false);
  const [error, setError] = useState(null);
  const [response, setResponse] = useState(null);

  const patchData = async (endpoint, data) => {
    try {
      setLoad(true);
      setError(null);
      const result = await axios.patch(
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
      console.error('Error patching data:', err);
      throw err;
    } finally {
      setLoad(false);
    }
  };

  const putData = async (endpoint, data) => {
    try {
      setLoad(true);
      setError(null);
      const result = await axios.put(
        `YOUR_BASE_API_URL/${endpoint}`,
        data,
        {
          headers: {
            Authorization: `Bearer YOUR_ACCESS_TOKEN`,
            'Content-Type': 'application/json',
          },
        }
      );
      setResponse(result.data);
      return result.data;
    } catch (err) {
      setError(err);
      console.error('Error updating data:', err);
      throw err;
    } finally {
      setLoad(false);
    }
  };

  const reset = () => {
    setError(null);
    setResponse(null);
  };

  return { patchData, putData, load, error, response, reset };
};

export default usePatchData;