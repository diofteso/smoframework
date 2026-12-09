import type { PolicyDocument } from "../domain/consent";

export const policyContent: Record<
  "en" | "vi",
  Record<PolicyDocument, string>
> = {
  en: {
    terms: `## About DiOfTeSo
DiOfTeSo is an independent collective of people working under a shared brand. It is not presented as an incorporated company. Members contribute to open-source engineering, security work and the verification programme within their agreed roles.

## Requests and reviews
Submit accurate operator information and only request work you are authorised to arrange. State the domains, project and scope clearly. Do not submit passwords, access tokens, private keys, or personal information about other people without a valid reason and permission. A submitted request is not an approval or a commitment to complete a review by a particular date.

## What a badge means
Verified records the checks completed within a published scope. Protected records an active security support relationship. Collab records a project collaboration. Rectangular and shield formats have the same meaning. A badge does not certify every activity of an operator, guarantee legality, or mean that a website has no vulnerabilities.

## Publication and corrections
Review the proposed public information before publication. Approved records can identify the subject, scope, reviewer, findings, relevant dates and current status. A record can be corrected, suspended or revoked. Use the linked record as the source of current status and report information that needs correction.

## Responsible use
Do not impersonate an operator, falsify evidence, spam requests, harass other participants, or use a badge outside its documented scope. Protect your account and use the recovery and verification options available. Programme access may be restricted when requests are abusive or ownership cannot be established.

## This preview
These are draft policies for a frontend prototype. Accounts, reviews, consent receipts and publications are simulated. Accepting this preview does not create a service contract. Production terms and any paid engagement need to be reviewed and agreed separately. Programme questions can be raised through the public [DiOfTeSo profile](https://github.com/diofteso).`,
    privacy: `## Account information
The planned service uses account identifiers, contact details, display names and optional profile images to operate accounts and support requests. A connected Google or GitHub account is intended to provide basic profile information with your permission. Linking a provider does not make a profile or private case public.

## Case information
Requests can contain operator details, domains, descriptions, references and case messages. Assigned reviewers and authorised collaborators use them to assess the agreed scope. Viewing a public record does not grant access to its private case. Do not place passwords, tokens, recovery codes or unrelated personal information in a request.

## What becomes public
Only information approved for publication belongs in the public registry and GitHub mirror: the subject, scope, named reviewer, findings, dates and record status. Private conversations, account recovery information, provider tokens and authentication secrets must be excluded. Published records can be corrected as new information is reviewed.

## Security and sign-in
Account security includes linked sign-in, recovery methods, optional two-step verification, access controls and logs of relevant actions. These controls reduce risk; they do not guarantee that incidents cannot happen. Before connecting a provider, review its own privacy information and the permissions requested.

## Your choices and contact
You can review your profile, request corrections and contact the team about account access or published information. Provide only the details needed to identify the issue. Use the public [DiOfTeSo profile](https://github.com/diofteso) for programme contact; do not post account secrets in a public issue.

## Data in this prototype
This preview stores sample business data, resized avatars, appearance preferences and a versioned consent receipt in this browser. It does not connect to Google, GitHub sign-in, email or a backend. Password and verification-code fields are not retained. Clearing browser data removes locally stored preview information. These draft policies must be completed for the actual production service.`,
  },
  vi: {
    terms: `## Về DiOfTeSo
DiOfTeSo là nhóm độc lập gồm các thành viên cộng tác dưới một tên thương hiệu chung, không tự giới thiệu là công ty có tư cách pháp nhân. Các thành viên đóng góp cho kỹ thuật mã nguồn mở, hoạt động bảo mật và chương trình xác minh theo vai trò đã thống nhất.

## Yêu cầu và quá trình xem xét
Cung cấp thông tin chủ thể chính xác và chỉ yêu cầu công việc mà bạn có quyền thực hiện hoặc uỷ quyền. Nêu rõ domain, dự án và phạm vi. Không gửi mật khẩu, token, khoá riêng hoặc thông tin cá nhân của người khác khi không có lý do phù hợp và sự cho phép. Gửi yêu cầu không đồng nghĩa đã được duyệt hoặc được cam kết hoàn tất vào một thời điểm cụ thể.

## Ý nghĩa của badge
Verified ghi nhận các kiểm tra trong phạm vi được công bố. Protected ghi nhận quan hệ hỗ trợ bảo mật đang hoạt động. Collab ghi nhận sự cộng tác trong dự án. Badge chữ nhật và khiên có ý nghĩa tương đương. Badge không xác nhận toàn bộ hoạt động của chủ thể là hợp pháp và không bảo đảm website không có lỗ hổng.

## Công bố và đính chính
Kiểm tra thông tin dự kiến công khai trước khi công bố. Bản ghi đã duyệt có thể nêu chủ thể, phạm vi, người thực hiện, kết quả, các mốc thời gian và trạng thái hiện tại. Bản ghi có thể được đính chính, tạm dừng hoặc thu hồi. Đối chiếu trạng thái qua bản ghi liên kết và báo cáo khi có thông tin cần cập nhật.

## Sử dụng có trách nhiệm
Không mạo danh chủ thể, giả mạo bằng chứng, spam yêu cầu, quấy rối người tham gia hoặc dùng badge ngoài phạm vi đã ghi nhận. Bảo vệ tài khoản và sử dụng các phương thức xác minh, khôi phục được cung cấp. Quyền truy cập chương trình có thể bị hạn chế khi có hành vi lạm dụng hoặc không xác lập được quyền quản lý.

## Bản xem thử này
Đây là chính sách nháp cho prototype frontend. Tài khoản, đánh giá, biên nhận đồng ý và xuất bản đều được mô phỏng. Chấp nhận trong bản xem thử không hình thành hợp đồng dịch vụ. Điều khoản vận hành thật và các công việc có phí cần được xem xét, thống nhất riêng. Có thể liên hệ về chương trình qua [trang DiOfTeSo](https://github.com/diofteso).`,
    privacy: `## Thông tin tài khoản
Dịch vụ dự kiến sử dụng tên tài khoản, thông tin liên hệ, tên hiển thị và ảnh đại diện tuỳ chọn để vận hành tài khoản, hỗ trợ yêu cầu. Kết nối Google hoặc GitHub nhằm tiếp nhận thông tin hồ sơ cơ bản theo sự cho phép của bạn. Liên kết nhà cung cấp không làm hồ sơ tài khoản hoặc nội dung case riêng tư trở thành công khai.

## Thông tin trong hồ sơ
Yêu cầu có thể chứa thông tin chủ thể, domain, mô tả, tham chiếu và tin nhắn trong case. Reviewer phụ trách và người cộng tác được cấp quyền sử dụng chúng để đánh giá phạm vi đã thống nhất. Xem bản ghi công khai không đồng nghĩa được xem case riêng tư. Không đưa mật khẩu, token, mã khôi phục hoặc dữ liệu cá nhân không liên quan vào hồ sơ.

## Phần được công khai
Chỉ thông tin đã được duyệt công bố mới thuộc sổ xác minh và bản sao GitHub: chủ thể, phạm vi, người thực hiện, kết quả, thời gian và trạng thái. Hội thoại riêng tư, thông tin khôi phục, token nhà cung cấp và bí mật xác thực phải được loại trừ. Bản ghi được phép đính chính sau khi xem xét thông tin mới.

## Bảo mật và đăng nhập
Các biện pháp dự kiến gồm liên kết đăng nhập, phương thức khôi phục, xác thực hai bước, phân quyền và ghi nhận thao tác liên quan. Những biện pháp này giảm rủi ro, không phải cam kết tuyệt đối không có sự cố. Trước khi liên kết tài khoản, xem chính sách của nhà cung cấp và các quyền đang được yêu cầu.

## Lựa chọn và liên hệ
Bạn có thể xem lại hồ sơ, yêu cầu sửa thông tin và liên hệ về quyền truy cập hoặc dữ liệu công khai. Chỉ cung cấp chi tiết cần thiết để xác định vấn đề. Dùng [trang DiOfTeSo](https://github.com/diofteso) để liên hệ về chương trình; không đăng bí mật tài khoản trong issue công khai.

## Dữ liệu của prototype
Bản xem thử lưu dữ liệu nghiệp vụ mẫu, ảnh đại diện đã thu nhỏ, tuỳ chọn giao diện và biên nhận đồng ý có phiên bản ngay trong trình duyệt. Chưa có kết nối đăng nhập Google, GitHub, email hoặc backend. Mật khẩu và mã xác minh nhập trong form không được lưu. Xoá dữ liệu trình duyệt sẽ xoá thông tin preview lưu cục bộ. Chính sách nháp này cần được hoàn thiện cho dịch vụ vận hành thật.`,
  },
};
