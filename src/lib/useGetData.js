import { useState, useEffect } from 'react';
import axios from 'axios';

const useGetData = (endpoint) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(
        `YOUR_BASE_API_URL/${endpoint}`, // Replace with your API base URL
        {
          headers: {
            Authorization: `Bearer YOUR_ACCESS_TOKEN`, // Add if needed
            'Content-Type': 'application/json',
          },
        }
      );
      setData(response.data);
    } catch (err) {
      setError(err);
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [endpoint]);

  const refetch = () => {
    fetchData();
  };

  return { data, loading, error, refetch };
};

export default useGetData;