import { AxiosError } from 'axios';
import Title from '../UI/Title/Title';
import styles from './ErrorMessage.module.scss';

export default function ErrorMessage({ error }: { error?: unknown }) {
  let errorMessage: string = 'Неизвестная ошибка';

  if (error instanceof AxiosError) {
    if (Array.isArray(error.response?.data.message)) {
      errorMessage = error.response.data.message.join('\n');
    }
    else {
      errorMessage = error.response?.data.message ?? error.message ?? error;
    }
  }
  else if (error instanceof Error) {
    errorMessage = error.message ?? error;
  }

  return (
    <Title className={styles['error-message']} level={5}>
      <>
        Что-то пошло не так:
        <br />
        {errorMessage}
      </>
    </Title>
  );
}
