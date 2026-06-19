import { useState, useEffect } from 'react';
import { getCharacterById } from '../services/api.js';

export function useCharacter(id) {
  const [state, setState] = useState({
    character: null,
    loading: true,
    error: ''
  });

  useEffect(() => {
    if (!id) return;
    let active = true;
    setState(prev => ({ ...prev, loading: true, error: '' }));

    getCharacterById(id)
      .then((res) => { if (active) setState({ character: res, loading: false, error: '' }); })
      .catch((err) => { if (active) setState({ character: null, loading: false, error: err.message }); });

    return () => { active = false; };
  }, [id]);

  return state;
}