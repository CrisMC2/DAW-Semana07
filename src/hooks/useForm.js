import { useReducer, useCallback } from 'react'

const initialState = {
  values: {},
  errors: {},
  touched: {},
  isSubmitting: false,
}

function formReducer(state, action) {
  switch (action.type) {
    case 'SET_VALUE':
      return {
        ...state,
        values: { ...state.values, [action.field]: action.value },
        errors: { ...state.errors, [action.field]: '' },
      }
    case 'SET_TOUCHED':
      return {
        ...state,
        touched: { ...state.touched, [action.field]: true },
      }
    case 'SET_ERRORS':
      return { ...state, errors: action.errors }
    case 'SET_SUBMITTING':
      return { ...state, isSubmitting: action.value }
    case 'RESET':
      return { ...initialState, values: action.initialValues || {} }
    default:
      return state
  }
}

export function useForm(initialValues = {}, validate) {
  const [state, dispatch] = useReducer(formReducer, {
    ...initialState,
    values: initialValues,
  })

  const handleChange = useCallback((field, value) => {
    dispatch({ type: 'SET_VALUE', field, value })
  }, [])

  const handleBlur = useCallback(field => {
    dispatch({ type: 'SET_TOUCHED', field })
  }, [])

  const handleSubmit = useCallback(
    async onSubmit => {
      const errors = validate ? validate(state.values) : {}
      dispatch({ type: 'SET_ERRORS', errors })

      if (Object.keys(errors).length > 0) return

      dispatch({ type: 'SET_SUBMITTING', value: true })
      try {
        await onSubmit(state.values)
        dispatch({ type: 'RESET', initialValues })
      } finally {
        dispatch({ type: 'SET_SUBMITTING', value: false })
      }
    },
    [state.values, validate, initialValues],
  )

  return { ...state, handleChange, handleBlur, handleSubmit }
}
