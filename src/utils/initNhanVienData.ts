/**
 * Initialize sample data for NhanVien (Employee) management
 */
export const initializeSampleData = () => {
  const STORAGE_KEY = 'nhan_vien_list';
  const existingData = localStorage.getItem(STORAGE_KEY);

  // Only initialize if no data exists
  if (existingData) {
    return;
  }

  const sampleData: NhanVien.IRecord[] = [
    {
      _id: '1',
      maNhanVien: 'NV001',
      hoTen: 'Nguyễn Văn A',
      chucVu: 'CV02',
      phongBan: 'PB01',
      luong: 15000000,
      trangThai: 'DA_KY_HOP_DONG',
      createdAt: new Date(2024, 0, 1).toISOString(),
      updatedAt: new Date(2024, 0, 1).toISOString(),
    },
    {
      _id: '2',
      maNhanVien: 'NV002',
      hoTen: 'Trần Thị B',
      chucVu: 'CV01',
      phongBan: 'PB02',
      luong: 12000000,
      trangThai: 'DA_KY_HOP_DONG',
      createdAt: new Date(2024, 1, 15).toISOString(),
      updatedAt: new Date(2024, 1, 15).toISOString(),
    },
    {
      _id: '3',
      maNhanVien: 'NV003',
      hoTen: 'Lê Văn C',
      chucVu: 'CV03',
      phongBan: 'PB03',
      luong: 20000000,
      trangThai: 'DA_KY_HOP_DONG',
      createdAt: new Date(2024, 2, 10).toISOString(),
      updatedAt: new Date(2024, 2, 10).toISOString(),
    },
    {
      _id: '4',
      maNhanVien: 'NV004',
      hoTen: 'Phạm Thị D',
      chucVu: 'CV01',
      phongBan: 'PB01',
      luong: 11000000,
      trangThai: 'THU_VIEC',
      createdAt: new Date(2024, 3, 5).toISOString(),
      updatedAt: new Date(2024, 3, 5).toISOString(),
    },
    {
      _id: '5',
      maNhanVien: 'NV005',
      hoTen: 'Hoàng Văn E',
      chucVu: 'CV02',
      phongBan: 'PB04',
      luong: 18000000,
      trangThai: 'NGHI_PHEP',
      createdAt: new Date(2024, 4, 20).toISOString(),
      updatedAt: new Date(2024, 4, 20).toISOString(),
    },
    {
      _id: '6',
      maNhanVien: 'NV006',
      hoTen: 'Võ Thị F',
      chucVu: 'CV04',
      phongBan: 'PB05',
      luong: 25000000,
      trangThai: 'DA_KY_HOP_DONG',
      createdAt: new Date(2024, 5, 1).toISOString(),
      updatedAt: new Date(2024, 5, 1).toISOString(),
    },
  ];

  localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleData));
};
