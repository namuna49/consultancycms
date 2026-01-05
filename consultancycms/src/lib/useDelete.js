import { useState } from 'react';
import axios from 'axios';

const useDeleteData = () => {
  const [load, setLoad] = useState(false);
  const [error, setError] = useState(null);
  const [response, setResponse] = useState(null);

  const deleteData = async (endpoint) => {
    try {
      setLoad(true);
      setError(null);
      const result = await axios.delete(
        `YOUR_BASE_API_URL/${endpoint}`, // Replace with your API base URL
        {
          headers: {
            Authorization: `Bearer YOUR_ACCESS_TOKEN`, // Add if needed
          },
        }
      );
      setResponse(result.data);
      return result.data;
    } catch (err) {
      setError(err);
      console.error('Error deleting data:', err);
      throw err;
    } finally {
      setLoad(false);
    }
  };

  const reset = () => {
    setError(null);
    setResponse(null);
  };

  return { deleteData, load, error, response, reset };
};

export default useDeleteData;