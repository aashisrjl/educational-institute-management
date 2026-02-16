import { FilterListType } from '../types';

export const courseFilterKey: FilterListType = [
  {
    label: 'Education Level',
    dataKey: 'edu_level',
    fieldName: 'education_level',
    hasSearch: false,
    searchFieldName: 'level',
    checkBoxData: { label: 'name', value: 'slug' },
  },
  {
    label: 'University',
    dataKey: 'university',
    fieldName: 'university',
    hasSearch: true,
    searchFieldName: 'uni',
    checkBoxData: { label: 'name', value: 'slug' },
  },
];

export const collegeFilterKey: FilterListType = [
  {
    label: 'University',
    dataKey: 'university',
    fieldName: 'university',
    hasSearch: true,
    searchFieldName: 'uni',
    checkBoxData: { label: 'name', value: 'slug' },
  },
  {
    label: 'District',
    dataKey: 'districts',
    fieldName: 'district',
    hasSearch: true,
    searchFieldName: 'district',
    checkBoxData: { label: 'name_en', value: 'name_en' },
  },
  {
    label: 'Province',
    dataKey: 'provinces',
    fieldName: 'province',
    hasSearch: false,
    searchFieldName: 'level',
    checkBoxData: { label: 'name_en', value: 'name_en' },
  },
  {
    label: 'Courses',
    dataKey: 'courses',
    fieldName: 'course',
    hasSearch: false,
    searchFieldName: 'course',
    checkBoxData: { label: 'name', value: 'slug', sub: 'university_name' },
  },
];

export const schoolFilterKey: FilterListType = [
  {
    label: 'District',
    dataKey: 'districts',
    fieldName: 'district',
    hasSearch: true,
    searchFieldName: 'district',
    checkBoxData: { label: 'name_en', value: 'name_en' },
  },
  {
    label: 'Province',
    dataKey: 'provinces',
    fieldName: 'province',
    hasSearch: false,
    searchFieldName: 'level',
    checkBoxData: { label: 'name_en', value: 'name_en' },
  },
];

export const universityListKey: FilterListType = [
  {
    label: 'Course',
    dataKey: 'courses',
    fieldName: 'course',
    hasSearch: true,
    searchFieldName: 'course',
    checkBoxData: { label: 'name', value: 'name' },
  },
];
