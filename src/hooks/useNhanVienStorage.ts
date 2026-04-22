import { message } from 'antd';
import { useCallback, useState } from 'react';
import type { TFilter } from '@/components/Table/typing';
import { EOperatorType } from '@/components/Table/constant';

const STORAGE_KEY = 'nhan_vien_list';

export const useNhanVienStorage = () => {
  const [danhSach, setDanhSach] = useState<NhanVien.IRecord[]>([]);
  const [record, setRecord] = useState<NhanVien.IRecord>();
  const [loading, setLoading] = useState<boolean>(false);
  const [formSubmiting, setFormSubmiting] = useState<boolean>(false);
  const [visibleForm, setVisibleForm] = useState<boolean>(false);
  const [edit, setEdit] = useState<boolean>(false);
  const [isView, setIsView] = useState<boolean>(true);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(10);
  const [total, setTotal] = useState<number>(0);
  const [condition, setCondition] = useState<any>({});
  const [filters, setFilters] = useState<TFilter<NhanVien.IRecord>[]>([]);
  const [sort, setSort] = useState<{ [k in keyof NhanVien.IRecord]?: 1 | -1 }>({});
  const [selectedIds, setSelectedIds] = useState<string[]>();

  // Get data for display
  const getModel = useCallback(
    async (
      paramCondition?: Partial<NhanVien.IRecord>,
      filterParams?: TFilter<NhanVien.IRecord>[],
      sortParam?: { [k in keyof NhanVien.IRecord]?: 1 | -1 },
      paramPage?: number,
      paramLimit?: number
    ) => {
      setLoading(true);
      try {
        const data = localStorage.getItem(STORAGE_KEY);
        let list: NhanVien.IRecord[] = data ? JSON.parse(data) : [];

        // Apply filters
        const filtersToApply = filterParams || filters;
        if (filtersToApply && filtersToApply.length > 0) {
          list = list.filter((item) => {
            return filtersToApply.every((filter) => {
              if (!filter.active) return true;
              
              const fieldValue = item[filter.field as keyof NhanVien.IRecord];
              const filterValues = filter.values || [];
              
              if (filter.operator === EOperatorType.CONTAIN) {
                // For string search (contains)
                const searchValue = filterValues[0]?.toString().toLowerCase() || '';
                return fieldValue?.toString().toLowerCase().includes(searchValue);
              } else if (filter.operator === EOperatorType.INCLUDE) {
                // For select filters (include)
                return filterValues.includes(fieldValue as string);
              }
              
              return true;
            });
          });
        }

        // Apply sorting
        const sortToApply = sortParam || sort;
        if (sortToApply && Object.keys(sortToApply).length > 0) {
          const [key, order] = Object.entries(sortToApply)[0];
          list.sort((a, b) => {
            const aVal = a[key as keyof NhanVien.IRecord];
            const bVal = b[key as keyof NhanVien.IRecord];

            if (typeof aVal === 'number' && typeof bVal === 'number') {
              return order === 1 ? aVal - bVal : bVal - aVal;
            }
            if (typeof aVal === 'string' && typeof bVal === 'string') {
              return order === 1 ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
            }
            return 0;
          });
        }

        setDanhSach(list);
        setTotal(list.length);
        return list;
      } catch (error) {
        console.error('Error loading data:', error);
        return [];
      } finally {
        setLoading(false);
      }
    },
    [filters]
  );

  // Add new record
  const postModel = useCallback(
    async (payload: Partial<NhanVien.IRecord>) => {
      if (formSubmiting) return Promise.reject('Form submiting');
      setFormSubmiting(true);
      try {
        const data = localStorage.getItem(STORAGE_KEY);
        const list: NhanVien.IRecord[] = data ? JSON.parse(data) : [];

        const newRecord: NhanVien.IRecord = {
          _id: `${Date.now()}-${Math.random()}`,
          maNhanVien: payload.maNhanVien || `NV${Date.now()}`,
          hoTen: payload.hoTen || '',
          chucVu: payload.chucVu || '',
          phongBan: payload.phongBan || '',
          luong: payload.luong || 0,
          trangThai: payload.trangThai || '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        list.push(newRecord);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
        setDanhSach(list);
        setTotal(list.length);
        message.success('Thêm mới nhân viên thành công');
        setVisibleForm(false);
        setEdit(false);

        return newRecord;
      } catch (error) {
        message.error('Lỗi khi thêm mới nhân viên');
        return Promise.reject(error);
      } finally {
        setFormSubmiting(false);
      }
    },
    [formSubmiting]
  );

  // Update record
  const putModel = useCallback(
    async (id: string, payload: Partial<NhanVien.IRecord>) => {
      if (formSubmiting) return Promise.reject('Form submiting');
      setFormSubmiting(true);
      try {
        const data = localStorage.getItem(STORAGE_KEY);
        const list: NhanVien.IRecord[] = data ? JSON.parse(data) : [];

        const index = list.findIndex((item) => item._id === id);
        if (index === -1) {
          message.error('Không tìm thấy nhân viên');
          return Promise.reject('Not found');
        }

        list[index] = {
          ...list[index],
          ...payload,
          _id: id,
          updatedAt: new Date().toISOString(),
        };

        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
        setDanhSach(list);
        message.success('Cập nhật nhân viên thành công');
        setVisibleForm(false);
        setEdit(false);

        return list[index];
      } catch (error) {
        message.error('Lỗi khi cập nhật nhân viên');
        return Promise.reject(error);
      } finally {
        setFormSubmiting(false);
      }
    },
    [formSubmiting]
  );

  // Delete record
  const deleteModel = useCallback(
    async (id: string, getData?: any) => {
      try {
        const data = localStorage.getItem(STORAGE_KEY);
        const list: NhanVien.IRecord[] = data ? JSON.parse(data) : [];

        const index = list.findIndex((item) => item._id === id);
        if (index === -1) {
          message.error('Không tìm thấy nhân viên');
          return Promise.reject('Not found');
        }

        list.splice(index, 1);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
        setDanhSach(list);
        setTotal(list.length);
        message.success('Xóa nhân viên thành công');

        if (getData) getData();
        else await getModel();

        return true;
      } catch (error) {
        message.error('Lỗi khi xóa nhân viên');
        return Promise.reject(error);
      }
    },
    [getModel]
  );

  // Delete many records
  const deleteManyModel = useCallback(
    async (ids: string[], getData?: any) => {
      try {
        const data = localStorage.getItem(STORAGE_KEY);
        const list: NhanVien.IRecord[] = data ? JSON.parse(data) : [];

        const newList = list.filter((item) => !ids.includes(item._id));
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newList));
        setDanhSach(newList);
        setTotal(newList.length);
        message.success(`Đã xóa ${ids.length} nhân viên`);

        if (getData) getData();
        else await getModel();

        return true;
      } catch (error) {
        message.error('Lỗi khi xóa nhân viên');
        return Promise.reject(error);
      }
    },
    [getModel]
  );

  // Handle edit
  const handleEdit = useCallback((rec: NhanVien.IRecord) => {
    setRecord(rec);
    setEdit(true);
    setVisibleForm(true);
    setIsView(false);
  }, []);

  // Handle add new
  const handleAddNew = useCallback(() => {
    setRecord(undefined);
    setEdit(false);
    setVisibleForm(true);
    setIsView(false);
  }, []);

  return {
    danhSach,
    setDanhSach,
    record,
    setRecord,
    loading,
    formSubmiting,
    visibleForm,
    setVisibleForm,
    edit,
    setEdit,
    isView,
    setIsView,
    page,
    setPage,
    limit,
    setLimit,
    total,
    condition,
    setCondition,
    filters,
    setFilters,
    sort,
    setSort,
    selectedIds,
    setSelectedIds,
    initFilter: [],
    getModel,
    postModel,
    putModel,
    deleteModel,
    deleteManyModel,
    handleEdit,
    handleAddNew,
  };
};
