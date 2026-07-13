/**
 * useInteraction hook
 * Provides interaction CRUD operations with loading states
 */
import { useDispatch, useSelector } from 'react-redux'
import { useCallback } from 'react'
import {
  fetchInteractions,
  createInteraction,
  updateInteraction,
  deleteInteraction,
  setFormData,
  clearFormData,
} from '../redux/features/interactionSlice'

export const useInteraction = () => {
  const dispatch = useDispatch()
  const { items, total, isLoading, isSubmitting, formData, error } =
    useSelector((state) => state.interactions)

  const loadInteractions = useCallback(
    (params) => dispatch(fetchInteractions(params)),
    [dispatch]
  )

  const saveInteraction = useCallback(
    (data) => dispatch(createInteraction(data)),
    [dispatch]
  )

  const editInteraction = useCallback(
    (id, data) => dispatch(updateInteraction({ id, data })),
    [dispatch]
  )

  const removeInteraction = useCallback(
    (id) => dispatch(deleteInteraction(id)),
    [dispatch]
  )

  const prefillForm = useCallback(
    (data) => dispatch(setFormData(data)),
    [dispatch]
  )

  const resetForm = useCallback(
    () => dispatch(clearFormData()),
    [dispatch]
  )

  return {
    interactions: items,
    total,
    isLoading,
    isSubmitting,
    formData,
    error,
    loadInteractions,
    saveInteraction,
    editInteraction,
    removeInteraction,
    prefillForm,
    resetForm,
  }
}
