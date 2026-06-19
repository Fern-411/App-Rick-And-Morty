import { useState, useEffect } from 'react';
import { getCharacters } from '../services/api';

export function useCharacters(filters) {
  const [state, setState] = useState({
    data: { results: [], info: { pages: 0 } },
    loading: true,
    error: ''
  });

  useEffect(() => {
    let active = true;
    setState(prev => ({ ...prev, loading: true, error: '' }));

    getCharacters(filters)
      .then((res) => { if (active) setState({ data: res, loading: false, error: '' }); })
      .catch((err) => { 
        if (active) setState({ data: { results: [], info: { pages: 0 } }, loading: false, error: err.message }); 
      });

    return () => { active = false; };
  }, [JSON.stringify(filters)]); 

  return { ...state }; 
}