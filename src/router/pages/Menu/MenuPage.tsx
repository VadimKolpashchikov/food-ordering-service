import Input from '@/components/UI/Input/Input';
import Title from '@/components/UI/Title/Title';
import SearchSvg from '@/assets/svg/search.svg?react';
import styles from './MenuPage.module.scss';
import { ProductList } from '@/components/product/ProductList/ProductList';
import { PREFIX } from '@/const/API';
import { useCallback, useEffect, useState, type ChangeEvent } from 'react';
import type { IProduct } from '@/types/Product.interface';
import Loader from '@/components/Loader/Loader';
import axios from 'axios';
import ErrorMessage from '@/components/ErrorMessage/ErrorMessage';
import ColumnPageLayout from '@/router/components/layouts/ColumnPageLayout/ColumnPageLayout';
import debounce from '@/helpers/debounce';

type Filters = {
  name: string;
};

export default function MenuPage() {
  const [search, setSearch] = useState<string>('');
  const [filters, setFilters] = useState<Filters>({ name: '' });
  const [products, setProducts] = useState<IProduct[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<unknown>(null);

  const getProducts = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      await new Promise((resolve) => {
        setTimeout(resolve, 500);
      });

      const { data } = await axios.get<IProduct[]>(`${PREFIX}/products/`, {
        params: {
          name: filters.name,
        },
      });

      if (Array.isArray(data)) {
        setProducts(data);
      }
    }
    catch (e) {
      console.error(e);
      setError(e);
    }

    setIsLoading(false);
  }, [filters]);

  const debouncedSetFilters = debounce((newFilters: Filters) => setFilters(newFilters), 700);

  const onSearch = (e: ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    setSearch(value);
    debouncedSetFilters({ ...filters, name: value });
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    getProducts();
  }, [getProducts, filters]);

  return (
    <ColumnPageLayout
      header={(
        <>
          <Title>Меню</Title>
          <Input
            className={styles['menu-page__search']}
            name="search"
            placeholder="Введите блюдо или состав"
            appearance="small"
            value={search}
            onChange={onSearch}
            prepend={<SearchSvg />}
          />
        </>
      )}
    >
      {isLoading && (<Loader />)}

      {!!error && <ErrorMessage error={error} />}

      {!isLoading && !error && (<ProductList items={products} />)}
    </ColumnPageLayout>
  );
}
