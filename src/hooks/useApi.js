import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';

/**
 * Custom hook for handling API calls with loading and error states
 * @param {Function} asyncAction - Redux async action
 * @param {Array} dependencies - Dependencies for useEffect
 * @returns {Object} { data, loading, error, refetch }
 */
export const useAsyncAction = (asyncAction, dependencies = []) => {
  const dispatch = useDispatch();
  const [localLoading, setLocalLoading] = useState(false);
  const [localError, setLocalError] = useState(null);

  const execute = useCallback(async (...args) => {
    try {
      setLocalLoading(true);
      setLocalError(null);
      const result = await dispatch(asyncAction(...args)).unwrap();
      return result;
    } catch (error) {
      setLocalError(error);
      throw error;
    } finally {
      setLocalLoading(false);
    }
  }, [dispatch, asyncAction]);

  return {
    execute,
    loading: localLoading,
    error: localError,
  };
};

/**
 * Custom hook for pagination
 * @param {Function} fetchAction - Action to fetch data
 * @param {Object} initialPagination - Initial pagination state
 * @returns {Object} Pagination state and handlers
 */
export const usePagination = (fetchAction, initialPagination = { skip: 0, limit: 10 }) => {
  const dispatch = useDispatch();
  const [pagination, setPagination] = useState(initialPagination);

  const handlePageChange = useCallback((skip, limit) => {
    const newPagination = { skip, limit: limit || pagination.limit };
    setPagination(newPagination);
    dispatch(fetchAction(newPagination));
  }, [dispatch, fetchAction, pagination.limit]);

  const handlePageSizeChange = useCallback((skip, limit) => {
    const newPagination = { skip: 0, limit };
    setPagination(newPagination);
    dispatch(fetchAction(newPagination));
  }, [dispatch, fetchAction]);

  return {
    pagination,
    handlePageChange,
    handlePageSizeChange,
  };
};

/**
 * Custom hook for form handling with validation
 * @param {Object} initialValues - Initial form values
 * @param {Function} onSubmit - Submit handler
 * @returns {Object} Form state and handlers
 */
export const useForm = (initialValues = {}, onSubmit) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = useCallback((name, value) => {
    setValues(prev => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  }, [errors]);

  const handleBlur = useCallback((name) => {
    setTouched(prev => ({ ...prev, [name]: true }));
  }, []);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    
    if (onSubmit) {
      try {
        await onSubmit(values);
      } catch (error) {
        console.error('Form submission error:', error);
      }
    }
  }, [values, onSubmit]);

  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  const setFieldError = useCallback((name, error) => {
    setErrors(prev => ({ ...prev, [name]: error }));
  }, []);

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
    setFieldError,
  };
};

/**
 * Custom hook for local storage
 * @param {string} key - Storage key
 * @param {*} initialValue - Initial value
 * @returns {Array} [value, setValue]
 */
export const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  const setValue = useCallback((value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, storedValue]);

  return [storedValue, setValue];
};
