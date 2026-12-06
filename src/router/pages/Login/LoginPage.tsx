import LoginForm from '@/components/auth/LoginForm/LoginForm';
import styles from './LoginPage.module.scss';
import Title from '@/components/UI/Title/Title';
import AuthFormComment from '@/components/auth/AuthFormComment/AuthFormComment';
import routes from '@/router/routes';
import type { FormData } from '@/components/auth/LoginForm/LoginForm.types';
import ErrorMessage from '@/components/ErrorMessage/ErrorMessage';
import { login, userActions } from '@/store/slices/user.slice';
import Loader from '@/components/Loader/Loader';
import { useAppDispatch, useAppStore } from '@/store/hooks';
import { useEffect } from 'react';

export default function LoginPage() {
  const { error, loading } = useAppStore((state) => state.user);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(userActions.resetError());
  }, [dispatch]);

  const sendLogin = async (formData: FormData) => {
    dispatch(login(formData));
  };

  return (
    <div className={styles['login-page']}>
      <Title>Вход</Title>

      {!!error && <ErrorMessage error={error} />}

      {loading && (<Loader />)}

      {!loading && (
        <>
          <LoginForm onSubmit={sendLogin} />

          <AuthFormComment
            text="Нет аккаунта?"
            link={{
              to: routes.register.path,
              text: 'Зарегистрироваться',
            }}
          />
        </>
      )}
    </div>
  );
}
