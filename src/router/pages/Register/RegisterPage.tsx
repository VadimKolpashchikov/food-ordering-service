import styles from './RegisterPage.module.scss';
import Title from '@/components/UI/Title/Title';
import AuthFormComment from '@/components/auth/AuthFormComment/AuthFormComment';
import routes from '@/router/routes';
import type { FormData } from '@/components/auth/RegisterForm/RegisterForm.types';
import ErrorMessage from '@/components/ErrorMessage/ErrorMessage';
import { register, userActions } from '@/store/slices/user.slice';
import Loader from '@/components/Loader/Loader';
import { useAppDispatch, useAppStore } from '@/store/hooks';
import RegisterForm from '@/components/auth/RegisterForm/RegisterForm';
import { useEffect } from 'react';

export default function RegisterPage() {
  const { error, loading } = useAppStore((state) => state.user);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(userActions.resetError());
  }, [dispatch]);

  const sendRegister = async (formData: FormData) => {
    dispatch(register(formData));
  };

  return (
    <div className={styles['register-page']}>
      <Title>Регистрация</Title>

      {!!error && <ErrorMessage error={error} />}

      {loading && (<Loader />)}

      {!loading && (
        <>
          <RegisterForm onSubmit={sendRegister} />

          <AuthFormComment
            text="Есть аккаунт?"
            link={{
              to: routes.login.path,
              text: 'Войти',
            }}
          />
        </>
      )}
    </div>
  );
}
