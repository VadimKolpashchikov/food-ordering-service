import type { FormAction, FormActionType, FormData, FormState, ValidState } from './RegisterForm.types';

export const INITIAL_STATE: FormState = {
  isValid: false,
  validState: {
    email: true,
    password: true,
    name: true,
  },
  formData: {
    email: '',
    password: '',
    name: '',
  },
};

export const actionTypes: { [k in FormActionType]: k } = {
  RESET_VALIDITY: 'RESET_VALIDITY',
  UPDATE_FORM_DATA: 'UPDATE_FORM_DATA',
  VALIDATE: 'VALIDATE',
};

export const formReducer = (state: FormState, action: FormAction) => {
  switch (action.type) {
    case actionTypes.RESET_VALIDITY:
      return {
        ...state,
        isValid: false,
        validState: { ...INITIAL_STATE.validState },
      } as FormState;

    case actionTypes.UPDATE_FORM_DATA: {
      const { payload } = action;
      const validState = { ...state.validState };

      for (const key in payload) {
        if (key in validState) {
          validState[key as keyof ValidState] = true;
        }
      }

      return {
        ...state,
        validState,
        isValid: false,
        formData: {
          ...state.formData,
          ...payload,
        },
      } as FormState;
    }

    case actionTypes.VALIDATE: {
      const { formData } = state;
      formData.email = formData.email.trim();
      formData.password = formData.password.trim();
      formData.name = formData.name.trim();

      const validState = Object.fromEntries(
        (Object.entries(INITIAL_STATE.validState) as [keyof ValidState, unknown][])
          .map(([key]) => [
            key,
            Boolean(formData[key as keyof FormData]),
          ]),
      ) as unknown as ValidState;

      return {
        validState,
        formData,
        isValid: Object.values(validState).every((val) => val),
      } as FormState;
    }

    default:
      return state;
  }
};
