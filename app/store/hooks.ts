import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from './store';

// These are just typed versions of useDispatch and useSelector
// Use these instead of the regular ones
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
