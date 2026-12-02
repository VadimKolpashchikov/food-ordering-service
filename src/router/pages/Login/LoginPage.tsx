import LoginForm from '@/components/auth/LoginForm/LoginForm';
import styles from './LoginPage.module.scss';
import Title from '@/components/UI/Title/Title';
import AuthFormComment from '@/components/auth/AuthFormComment/AuthFormComment';
import routes from '@/router/routes';
import type { FormData } from '@/components/auth/LoginForm/LoginForm.types';
import axios from 'axios';
import { PREFIX } from '@/const/API';
import { useState } from 'react';
import ErrorMessage from '@/components/ErrorMessage/ErrorMessage';
import type LoginResponse from '@/types/LoginResponse.interface';
import { useAppDispatch } from '@/store/store';
import { userActions } from '@/store/slices/user.slice';

export default function LoginPage() {
  const [error, setError] = useState<unknown>(null);
  const dispatch = useAppDispatch();

  const sendLogin = async (formData: FormData) => {
    try {
      const { data } = await axios.post<LoginResponse>(`${PREFIX}/auth/login`, formData);
      setError(null);
      dispatch(userActions.addJwt(data.access_token));
    }
    catch (e) {
      setError(e);
    }
  };

  return (
    <div className={styles['login-page']}>
      <Title>Вход</Title>

      {!!error && <ErrorMessage error={error} />}

      <LoginForm onSubmit={sendLogin} />

      <AuthFormComment
        text="Нет аккаунта?"
        link={{
          to: routes.register.path,
          text: 'Зарегистрироваться',
        }}
      />
    </div>
  );
}
