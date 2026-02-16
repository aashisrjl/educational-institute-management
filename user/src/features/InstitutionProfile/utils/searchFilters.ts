import { FilterType } from '../types';
import { formatFilterList } from './formatFilter';

export const searchFilters = (
  filterList: FilterType[],
  keys: { label: string; value: string },
  searchText?: string,
) => {
  const pattern = new RegExp(searchText ?? '', 'i');
  const list =
    formatFilterList(filterList ?? [], keys.value, keys.label, 'count') ?? [];
  return list?.filter(({ label }) => pattern.test(label));
};
