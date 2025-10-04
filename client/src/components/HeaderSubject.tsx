import { AppstoreOutlined } from "@ant-design/icons";
import chuong from "../assets/chuong.png";
import caiDat from "../assets/cai_dat.png";
import hoiCham from "../assets/hoi_cham.png";

export default function SubjectHeader() {
  return (
    <div className="flex justify-between items-center mb-5 border-b border-[#E5E9EB] pb-">
      <div className="flex items-center gap-2">
        <AppstoreOutlined className="text-xl" />
      </div>

      <div className="flex gap-2 items-center">
        <img src={chuong} alt="chuông" className="w-8 h-8 object-contain rounded" />
        <img src={caiDat} alt="cài đặt" className="w-8 h-8 object-contain rounded" />
        <img src={hoiCham} alt="hỏi chấm" className="w-8 h-8 object-contain rounded" />
        <img
          src="https://tintuc.dienthoaigiakho.vn/wp-content/uploads/2023/08/cong-thuc-chinh-anh-chan-dung1.jpg"
          alt="avatar"
          className="w-8 h-8 object-cover rounded-full"
        />
      </div>
    </div>
  );
}
