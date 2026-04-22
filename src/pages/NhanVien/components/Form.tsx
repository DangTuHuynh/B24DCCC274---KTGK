import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Form, Input, InputNumber, Select } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';
import { CHUC_VU_DATA, NHAN_VIEN_STATUS_LABEL, PHONG_BAN_DATA } from '@/services/NhanVien/constant';

const FormNhanVien = (props: any) => {
  const [form] = Form.useForm();
  const { record, setVisibleForm, edit, postModel, putModel, formSubmiting, visibleForm } =
    useModel('nhanvien.nhanvien');
  const title = props?.title ?? '';

  useEffect(() => {
    if (!visibleForm) resetFieldsForm(form);
    else if (record?._id) form.setFieldsValue(record);
    else if (visibleForm && !edit) {
      // Pre-fill with auto-generated code for new employee
      form.setFieldsValue({ maNhanVien: generateMaNhanVien() });
    }
  }, [record?._id, visibleForm, edit]);

  // Generate employee code automatically
  const generateMaNhanVien = () => {
    const timestamp = Date.now().toString().slice(-8);
    return `NV${timestamp}`;
  };

  const onFinish = async (values: NhanVien.IRecord) => {
    if (edit) {
      putModel(record?._id ?? '', values)
        .then()
        .catch((er) => console.log(er));
    } else {
      // Always auto-generate code for new employee if not provided
      const dataToSubmit = {
        ...values,
        maNhanVien: values.maNhanVien && values.maNhanVien.trim() ? values.maNhanVien : generateMaNhanVien(),
      };
      postModel(dataToSubmit)
        .then(() => form.resetFields())
        .catch((er) => console.log(er));
    }
  };

  return (
    <Card title={(edit ? 'Chỉnh sửa ' : 'Thêm mới ') + title?.toLowerCase()}>
      <Form onFinish={onFinish} form={form} layout="vertical">
        <Form.Item
          name="maNhanVien"
          label="Mã nhân viên"
          rules={[...rules.text, ...rules.length(50)]}
        >
          <Input
            placeholder="Để trống để tự động sinh mã"
            disabled={!edit}
            onFocus={(e) => {
              if (!edit && !e.target.value) {
                form.setFieldsValue({ maNhanVien: generateMaNhanVien() });
              }
            }}
          />
        </Form.Item>

        <Form.Item
          name="hoTen"
          label="Họ tên"
          rules={[
            ...rules.required,
            {
              pattern: /^[a-zA-ZÀ-ỿ\s]+$/,
              message: 'Họ tên không được chứa ký tự đặc biệt',
            },
            ...rules.length(50),
          ]}
        >
          <Input placeholder="Nhập họ tên nhân viên" />
        </Form.Item>

        <Form.Item
          name="chucVu"
          label="Chức vụ"
          rules={[...rules.required]}
        >
          <Select placeholder="Chọn chức vụ">
            {CHUC_VU_DATA.map((cv) => (
              <Select.Option key={cv.id} value={cv.id}>
                {cv.name}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          name="phongBan"
          label="Phòng ban"
          rules={[...rules.required]}
        >
          <Select placeholder="Chọn phòng ban">
            {PHONG_BAN_DATA.map((pb) => (
              <Select.Option key={pb.id} value={pb.id}>
                {pb.name}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <Form.Item
          name="luong"
          label="Lương (VND)"
          rules={[...rules.required]}
        >
          <InputNumber
            style={{ width: '100%' }}
            placeholder="Nhập lương"
            min={0}
          />
        </Form.Item>

        <Form.Item
          name="trangThai"
          label="Trạng thái"
          rules={[...rules.required]}
        >
          <Select placeholder="Chọn trạng thái">
            {Object.entries(NHAN_VIEN_STATUS_LABEL).map(([key, label]) => (
              <Select.Option key={key} value={key}>
                {label}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>

        <div className="form-footer">
          <Button loading={formSubmiting} htmlType="submit" type="primary">
            {!edit ? 'Thêm mới' : 'Lưu lại'}
          </Button>
          <Button onClick={() => setVisibleForm(false)}>Hủy</Button>
        </div>
      </Form>
    </Card>
  );
};

export default FormNhanVien;
