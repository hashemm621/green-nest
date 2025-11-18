import axios from "axios";
import { useEffect, useState } from "react";

const usePlantsData = () => {
  const [plantsData, setPlantsData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const fetchPlants = async () => {
      setLoading(true);
      try {
        const res = await axios.get("../Plants.json");
        if (isMounted) setPlantsData(res.data);
      } catch (err) {
        if (isMounted) setError(err.message);
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    fetchPlants();
    return () => {
      isMounted = false;
    };
  }, []);

  return { plantsData, loading, error };
};

export default usePlantsData;
