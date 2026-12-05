import LoginForm from '@/components/auth/LoginForm/LoginForm';
import styles from './LoginPage.module.scss';
import Title from '@/components/UI/Title/Title';
import AuthFormComment from '@/components/auth/AuthFormComment/AuthFormComment';
import routes from '@/router/routes';
import type { FormData } from '@/components/auth/LoginForm/LoginForm.types';
import ErrorMessage from '@/components/ErrorMessage/ErrorMessage';
import { useAppDispatch, useAppStore } from '@/store/store';
import { login } from '@/store/slices/user.slice';
import Loader from '@/components/Loader/Loader';

export default function LoginPage() {
  const loginError = useAppStore((state) => state.user.loginError);
  const isLoading = useAppStore((state) => state.user.loginLoading);
  const dispatch = useAppDispatch();

  const sendLogin = async (formData: FormData) => {
    dispatch(login(formData));
  };

  return (
    <div className={styles['login-page']}>
      <Title>Вход</Title>

      {!!loginError && <ErrorMessage error={loginError} />}

      {isLoading && (<Loader />)}

      {!isLoading && (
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
