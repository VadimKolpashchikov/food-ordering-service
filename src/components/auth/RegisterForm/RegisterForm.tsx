import Input from '@/components/UI/Input/Input';
import styles from '../AuthForm.module.scss';
import Button from '@/components/UI/Button/Button';
import { useFormOptions } from './useFormOptions.hook';
import type { FormData } from './RegisterForm.types';
import { useEffect } from 'react';

export default function RegisterForm({ onSubmit }: { onSubmit?: (formData: FormData) => void }) {
  const {
    actions, formData, isValid, fields,
  } = useFormOptions();

  const submitHandler = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    actions.validate();
  };

  useEffect(() => {
    if (isValid) {
      onSubmit?.(formData);
    }
  }, [isValid, onSubmit, formData]);

  return (
    <form className={styles['auth-form']} onSubmit={submitHandler}>
      {fields.map((field) => (<Input key={field.name} {...field} />))}

      <Button
        type="submit"
        className={styles['auth-form__button-submit']}
        size="xl"
      >
        Зарегистрироваться
      </Button>
    </form>
  );
}
