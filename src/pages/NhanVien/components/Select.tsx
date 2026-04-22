import { Select } from 'antd';
import { CHUC_VU_DATA, PHONG_BAN_DATA } from '@/services/NhanVien/constant';

export const ChucVuSelect = (props: any) => {
  return (
    <Select {...props} placeholder="Chọn chức vụ">
      {CHUC_VU_DATA.map((cv: any) => (
        <Select.Option key={cv.id} value={cv.id}>
          {cv.name}
        </Select.Option>
      ))}
    </Select>
  );
};

export const PhongBanSelect = (props: any) => {
  return (
    <Select {...props} placeholder="Chọn phòng ban">
      {PHONG_BAN_DATA.map((pb: any) => (
        <Select.Option key={pb.id} value={pb.id}>
          {pb.name}
        </Select.Option>
      ))}
    </Select>
  );
};
