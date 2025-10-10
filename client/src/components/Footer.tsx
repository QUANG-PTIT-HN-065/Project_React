import { TwitterOutlined, FacebookOutlined, TikTokOutlined, InstagramOutlined } from "@ant-design/icons";

const Footer = () => (
  <footer className="bg-black text-white px-40 py-24 flex justify-between ">
    <div>
      <p className="text-gray-300 leading-relaxed fon text-[14px] w-[384px]">Chúng tôi cung cấp giải pháp học tập, giúp học sinh và viên học tập tốt hơn và hiệu quả hơn.</p>
      <div className="flex gap-6 mt-10 text-xl">
        <TwitterOutlined />
        <FacebookOutlined />
        <TikTokOutlined />
        <InstagramOutlined />
      </div>
    </div>

    <div>
      <h3 className="font-semibold mb-3">Danh mục</h3>
      <p className="text-[#CFCFCF]">Môn học</p>
      <p className="text-[#CFCFCF]">Bài học</p>
      <p className="text-[#CFCFCF]">Ghi chú</p>
    </div>

    <div>
      <h3 className="font-semibold mb-3">Hỗ trợ khách hàng</h3>
      <p className="text-[#CFCFCF]">Tìm kiếm dịch vụ</p>
      <p className="text-[#CFCFCF]">Điều khoản sử dụng</p>
      <p className="text-[#CFCFCF]">Chính sách và điều khoản</p>
    </div>
  </footer>
);
export default Footer;
