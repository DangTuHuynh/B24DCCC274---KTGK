// Status constants
export const NHAN_VIEN_STATUS = {
  THU_VIEC: 'THU_VIEC',
  DA_KY_HOP_DONG: 'DA_KY_HOP_DONG',
  NGHI_PHEP: 'NGHI_PHEP',
  DA_THOI_VIEC: 'DA_THOI_VIEC',
} as const;

export const NHAN_VIEN_STATUS_LABEL = {
  [NHAN_VIEN_STATUS.THU_VIEC]: 'Thử việc',
  [NHAN_VIEN_STATUS.DA_KY_HOP_DONG]: 'Đã ký hợp đồng',
  [NHAN_VIEN_STATUS.NGHI_PHEP]: 'Nghỉ phép',
  [NHAN_VIEN_STATUS.DA_THOI_VIEC]: 'Đã thôi việc',
} as const;

// Positions (Chức vụ)
export const CHUC_VU_DATA = [
  { id: 'CV01', name: 'Nhân viên' },
  { id: 'CV02', name: 'Trưởng nhóm' },
  { id: 'CV03', name: 'Trưởng phòng' },
  { id: 'CV04', name: 'Phó giám đốc' },
  { id: 'CV05', name: 'Giám đốc' },
];

// Departments (Phòng ban)
export const PHONG_BAN_DATA = [
  { id: 'PB01', name: 'Phòng Công Nghệ Thông Tin' },
  { id: 'PB02', name: 'Phòng Tài Chính' },
  { id: 'PB03', name: 'Phòng Nhân Sự' },
  { id: 'PB04', name: 'Phòng Kinh Doanh' },
  { id: 'PB05', name: 'Phòng Hành Chính' },
];

// Deletable statuses
export const DELETABLE_STATUSES = [NHAN_VIEN_STATUS.THU_VIEC, NHAN_VIEN_STATUS.DA_THOI_VIEC];
