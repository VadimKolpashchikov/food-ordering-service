import { useReducer, useRef } from 'react';
import { formReducer, actionTypes, INITIAL_STATE } from './RegisterForm.state';

export function useFormOptions() {
  const [{
    validState, formData, isValid,
  }, dispatchForm] = useReducer(formReducer, INITIAL_STATE);

  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  const focusFirstInvalidField = (): void => {
    switch (true) {
      case !validState.email:
        emailRef.current?.focus();
        break;
      case !validState.password:
        passwordRef.current?.focus();
        break;
      case !validState.name:
        nameRef.current?.focus();
        break;
      default:
        break;
    }
  };

  const onControlChange = ({ target: { name, value } }: { target: React.ChangeEvent<HTMLInputElement>['target'] }) => {
    dispatchForm({
      type: actionTypes.UPDATE_FORM_DATA,
      payload: { [name]: value },
    });
  };

  const validate = () => {
    dispatchForm({ type: actionTypes.VALIDATE });

    if (!isValid) {
      focusFirstInvalidField();
    }

    return isValid;
  };

  return {
    actions: {
      validate,
      onControlChange,
    },
    formData,
    isValid,
    fields: [
      {
        value: formData.email,
        ref: emailRef,
        invalid: !validState.email,
        label: 'Email',
        name: 'email',
        placeholder: 'Email',
        onChange: onControlChange,
      },
      {
        value: formData.password,
        ref: passwordRef,
        invalid: !validState.password,
        name: 'password',
        label: 'Пароль',
        placeholder: 'Пароль',
        onChange: onControlChange,
      },
      {
        value: formData.name,
        ref: nameRef,
        invalid: !validState.name,
        name: 'name',
        label: 'Ваше имя',
        placeholder: 'Имя',
        onChange: onControlChange,
      },
    ],
  };
}
