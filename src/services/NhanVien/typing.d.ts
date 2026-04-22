declare module NhanVien {
  export interface IRecord {
    _id: string;
    maNhanVien?: string;
    hoTen: string;
    chucVu: string;
    phongBan: string;
    luong: number;
    trangThai: string;
    createdAt?: string;
    updatedAt?: string;
  }
}
