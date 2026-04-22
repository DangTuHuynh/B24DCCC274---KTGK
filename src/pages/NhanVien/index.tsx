import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Popconfirm, Tooltip, Tag, message } from 'antd';
import moment from 'moment';
import { useModel } from 'umi';
import { useEffect } from 'react';
import Form from './components/Form';
import {
  CHUC_VU_DATA,
  NHAN_VIEN_STATUS,
  NHAN_VIEN_STATUS_LABEL,
  PHONG_BAN_DATA,
  DELETABLE_STATUSES,
} from '@/services/NhanVien/constant';

const NhanVienPage = () => {
  const { getModel, page, limit, deleteModel, handleEdit, setSort } = useModel('nhanvien.nhanvien');

  // Set default sorting by salary descending
  useEffect(() => {
    setSort({ luong: -1 });
  }, []);

  // Get label for select values
  const getChucVuLabel = (id: string) => CHUC_VU_DATA.find((cv) => cv.id === id)?.name || id;
  const getPhongBanLabel = (id: string) => PHONG_BAN_DATA.find((pb) => pb.id === id)?.name || id;

  // Color mapping for status
  const getStatusColor = (status: string) => {
    switch (status) {
      case NHAN_VIEN_STATUS.THU_VIEC:
        return 'orange';
      case NHAN_VIEN_STATUS.DA_KY_HOP_DONG:
        return 'green';
      case NHAN_VIEN_STATUS.NGHI_PHEP:
        return 'blue';
      case NHAN_VIEN_STATUS.DA_THOI_VIEC:
        return 'red';
      default:
        return 'default';
    }
  };

  // Handle delete with condition
  const handleDelete = (record: NhanVien.IRecord) => {
    if (!DELETABLE_STATUSES.includes(record.trangThai as any)) {
      message.warning(
        `Chỉ có thể xóa nhân viên có trạng thái "${NHAN_VIEN_STATUS_LABEL[NHAN_VIEN_STATUS.THU_VIEC]}" hoặc "${NHAN_VIEN_STATUS_LABEL[NHAN_VIEN_STATUS.DA_THOI_VIEC]}"`
      );
      return;
    }
    deleteModel(record._id, getModel);
  };

  const columns: IColumn<NhanVien.IRecord>[] = [
    {
      title: 'Mã nhân viên',
      dataIndex: 'maNhanVien',
      width: 120,
      filterType: 'string',
      sortable: false,
    },
    {
      title: 'Họ tên',
      dataIndex: 'hoTen',
      width: 180,
      filterType: 'string',
      sortable: false,
    },
    {
      title: 'Chức vụ',
      dataIndex: 'chucVu',
      width: 150,
      filterType: 'select',
      filterData: CHUC_VU_DATA.map((cv) => ({ label: cv.name, value: cv.id })),
      sortable: false,
      render: (val: string) => getChucVuLabel(val),
    },
    {
      title: 'Phòng ban',
      dataIndex: 'phongBan',
      width: 200,
      filterType: 'select',
      filterData: PHONG_BAN_DATA.map((pb) => ({ label: pb.name, value: pb.id })),
      sortable: false,
      render: (val: string) => getPhongBanLabel(val),
    },
    {
      title: 'Lương (VND)',
      dataIndex: 'luong',
      width: 130,
      align: 'right',
      sortable: true,
      defaultSortOrder: 'descend',
      render: (val: number) => new Intl.NumberFormat('vi-VN').format(val),
    },
    {
      title: 'Trạng thái',
      dataIndex: 'trangThai',
      width: 140,
      align: 'center',
      sortable: false,
      render: (val: string) => (
        <Tag color={getStatusColor(val)}>{NHAN_VIEN_STATUS_LABEL[val as keyof typeof NHAN_VIEN_STATUS_LABEL] || val}</Tag>
      ),
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'createdAt',
      width: 140,
      align: 'center',
      sortable: false,
      render: (val) => (val ? moment(val).format('DD/MM/YYYY HH:mm') : '-'),
    },
    {
      title: 'Thao tác',
      align: 'center',
      width: 100,
      fixed: 'right',
      render: (record: NhanVien.IRecord) => (
        <>
          <Tooltip title="Chỉnh sửa">
            <Button onClick={() => handleEdit(record)} type="link" icon={<EditOutlined />} />
          </Tooltip>
          <Tooltip title={DELETABLE_STATUSES.includes(record.trangThai as any) ? 'Xóa' : 'Không thể xóa'}>
            <Popconfirm
              onConfirm={() => handleDelete(record)}
              title="Bạn có chắc chắn muốn xóa nhân viên này?"
              placement="topLeft"
              okText="Xóa"
              cancelText="Hủy"
            >
              <Button
                danger
                type="link"
                icon={<DeleteOutlined />}
                disabled={!DELETABLE_STATUSES.includes(record.trangThai as any)}
              />
            </Popconfirm>
          </Tooltip>
        </>
      ),
    },
  ];

  return (
    <TableBase
      columns={columns}
      dependencies={[page, limit]}
      modelName="nhanvien.nhanvien"
      title="Quản lý nhân viên"
      Form={Form}
      buttons={{ import: false }}
    />
  );
};

export default NhanVienPage;
