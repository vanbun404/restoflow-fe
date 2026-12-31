# RestoFlow — API Contract & Error Codes

**Version:** 1.0.0 (đề xuất chốt trước khi code)  
**Ngày:** 31/12/2026  
**Áp dụng:** `restaurantos-fe` (Next.js/TypeScript) và `restaurantos-be` (NestJS/TypeScript, Supabase PostgreSQL).  
**Nguồn:** SRS RestoFlow v2.0, mục 4.1, phụ lục B (56 nhóm API); workbook RestoFlow bản 9 tuần, sheet 04_API_Endpoints và 03_Database_Schema.  
**Trạng thái:** Hợp đồng thiết kế, chưa đối chiếu với controller, migration, RLS thực tế của hai repo. Tên DTO và mã lỗi được chuẩn hóa mới trong tài liệu này. Không đổi tên cột DB chỉ vì tên trường API khác.

## 1. Cách sử dụng giữa hai repo

- Commit file này vào `docs/API_CONTRACT.md` ở cả hai repo; cùng phiên bản và nội dung.
- BE là nguồn phát sinh hợp đồng thực thi: NestJS controllers, DTO validation, Swagger/OpenAPI; FE dùng types và client được đồng bộ từ BE. Tài liệu này định nghĩa hành vi; không tự động sinh code.
- Khi sửa API: cập nhật contract trước, review thay đổi, cập nhật DTO BE và types FE cùng đợt; kiểm thử contract trên staging. Thêm trường optional không phá tương thích: minor; thay kiểu/xóa/đổi tên trường hoặc đổi ý nghĩa mã lỗi: major, cân nhắc `/api/v2`. Không sửa API v1 đang chạy âm thầm.
- Đề xuất thư mục FE: `src/lib/api/client.ts`, `src/lib/api/error-codes.ts`, `src/types/api.ts`, `src/features/<module>/api.ts`. BE: `src/common/filters/http-exception.filter.ts`, `src/common/errors/error-code.ts`, `src/common/interceptors/response.interceptor.ts`, `src/modules/<module>/dto/`. Điều chỉnh đường dẫn theo repo hiện có.
- Commit ví dụ: `docs(api): define v1 contract and shared error codes`.

## 2. Giao thức và biến môi trường

| Thuộc tính | Quy ước |
|---|---|
| Base URL FE local | `http://localhost:3001/api/v1` (port đề xuất, sửa theo BE thực tế) |
| FE env | `NEXT_PUBLIC_API_BASE_URL=http://localhost:3001/api/v1` |
| BE env | `PORT=3001`, `CORS_ALLOWED_ORIGINS=http://localhost:3000`; DATABASE_URL, Supabase, payment/LLM secrets chỉ ở BE |
| Định dạng | HTTP(S) + JSON UTF-8; HTTPS ở staging/prod |
| Content-Type | `application/json` khi gửi JSON; webhook theo provider, xuất file theo Content-Type riêng |
| Authorization | `Bearer <accessToken>`: JWT staff hoặc guest token theo phiên; BE xác minh loại, issuer/expiry, role, phạm vi tài nguyên |
| Idempotency-Key | UUID/string ngẫu nhiên duy nhất cho một thao tác ghi được đánh dấu **I**. Retry nguyên request + key; không dùng chung key cho payload khác. BE lưu key, actor/scope, fingerprint và kết quả; commit nguyên tử. |
| X-Request-Id | BE phát sinh UUID (hoặc nhận ID hợp lệ từ client), trả header và body; dùng để trace, không dùng làm key chống trùng |
| CORS | Chỉ cho origin FE cụ thể; allow Authorization, Content-Type, Idempotency-Key, X-Request-Id; expose X-Request-Id, Retry-After, Content-Disposition |
| Date/time | ISO 8601 UTC, vd `2026-12-31T03:00:00.000Z`; kỳ báo cáo theo Asia/Ho_Chi_Minh; date YYYY-MM-DD |
| Tiền | VND integer không âm trong phạm vi JS safe integer; signedAmountVnd có thể âm đối với điều chỉnh đã duyệt; BE dùng integer/decimal chính xác |
| Số lượng kho/giá vốn decimal | Chuỗi thập phân, vd `"250.000"`, `"12.500000"`; BE tính bằng numeric/decimal, FE không auto parse float |
| ID / tên trường | UUID dạng string; camelCase ở JSON, snake_case ở PostgreSQL, mapping bằng DTO/repository |
| Null và optional | `field?` = có thể bỏ; `field: T|null` = luôn có, null nếu chưa biết; PATCH bỏ field = giữ nguyên, null chỉ xóa nếu schema cho phép |
| Phân trang | `page=1&limit=20`, limit 1–100; kết quả `{items,page,limit,total}`. Notifications/audit dùng cursor độc lập `{items,nextCursor}` |
| Khoảng ngày | `from` gồm ngày đầu, `to` gồm ngày cuối theo giờ VN; BE dùng khoảng UTC [start, endExclusive) |

### 2.1 Envelope thống nhất

Mọi API JSON thông thường trả đúng một trong hai cấu trúc; không lồng envelope hai lần. HTTP status là trạng thái thực của request, không trả 200 kèm success=false. 201 cho tạo tài nguyên mới, 202 cho job bất đồng bộ, 200 cho đọc/cập nhật/xóa mềm. Cố ý dùng 200 + data null cho logout hoặc thao tác không có dữ liệu, không dùng 204 cho những route JSON này.

```ts
type UUID = string;
type DateTime = string;
type Decimal = string;
type Vnd = number;
type Page<T> = { items: T[]; page: number; limit: number; total: number };
type CursorPage<T> = { items: T[]; nextCursor: string | null };

type ApiSuccess<T> = {
  success: true;
  data: T;
  message: string;
  requestId: UUID;
};
type ApiError = {
  success: false;
  statusCode: number;
  code: string; // ErrorCode trong mục 7; FE có fallback cho mã mới
  message: string; // tiếng Việt an toàn; FE không parse chuỗi này
  details: Record<string, unknown> | null;
  requestId: UUID;
};
type ApiResponse<T> = ApiSuccess<T> | ApiError;
```

**Lưu ý:** lỗi mạng hoặc timeout ở trình duyệt không có envelope; FE tạo mã local riêng. File export và webhook provider là ngoại lệ; endpoint health có hợp đồng riêng nếu repo đã có.

Ví dụ 201:
```json
{
  "success": true,
  "data": {"id":"1f8d4e17-f1a1-4d11-9d61-d9e334b02ff1","state":"active"},
  "message": "Tạo thành công",
  "requestId":"fd4c210a-863c-4a76-b0da-c971c5be1086"
}
```

Ví dụ 400 (chỉ field và thông báo an toàn, không trả password/token):
```json
{
  "success":false,
  "statusCode":400,
  "code":"VALIDATION_ERROR",
  "message":"Dữ liệu không hợp lệ",
  "details":{"fields":[{"field":"items.0.quantity","reason":"Phải là số nguyên dương"}]},
  "requestId":"fd4c210a-863c-4a76-b0da-c971c5be1086"
}
```

### 2.2 Xác thực và quyền

| Ký hiệu | Vai trò | Quyền |
|---|---|---|
| PUB | Chưa đăng nhập | Login, reset, join; menu công khai không nằm trong MVP (menu cần guest/staff). |
| G | customer guest | Chỉ dữ liệu phiên bàn đang hoạt động, thread AI thuộc guest; không đọc giá vốn/tồn nguyên liệu/nhân sự. |
| W | waiter | Mở phiên, xác nhận khách, phục vụ, xử lý hỗ trợ, dọn bàn. |
| K | kitchen | Hàng đợi trạm được cấp quyền, trạng thái món, xử lý hủy theo chính sách. |
| C | cashier | Yêu cầu thanh toán, tiền mặt, đối soát, kết ca. |
| O | owner | Cấu hình/nhân viên/kho/tài chính và giám sát; các quyền tác vụ được ghi rõ ở từng route, không tự động đồng nghĩa quyền thu ngân. |
| S | staff | Một trong W/K/C/O, dữ liệu giới hạn đúng nhiệm vụ. |
| P | provider | Webhook ký xác thực; không dùng Bearer staff. |
| SYS | internal | Worker/job, không mở API công khai. |

- Staff role có thể nhiều; BE lấy role từ quyền server/Supabase, không tin role FE gửi. Staff inactive bị chặn.
- Guest join trả token ngắn hạn + sessionId; mỗi lần gọi protected API kiểm tra token, session/guest ownership, scope và trạng thái. Guest chỉ xem hóa đơn/receipt đã trả tiền trong thời hạn receipt-only theo chính sách, không được tạo order mới. Giữ quyền truy cập read-only riêng cho kết quả thanh toán (không dùng token cũ để tiếp tục gọi món).
- Staff access token lưu trong bộ nhớ FE; refresh token dùng HttpOnly Secure cookie (local HTTP cấu hình dev riêng, cross-site cookie cần CORS credentials và CSRF control). Guest token lưu sessionStorage/bộ nhớ, không log. Nếu refresh BE hiện dùng DTO refreshToken, thống nhất lại trước code; trong contract này chọn cookie.
- Reset mật khẩu dùng email flow Supabase; response chung, không tiết lộ email tồn tại. Không đưa service role key/db password lên FE.
- 401 staff: thử refresh đúng một lần khi access token hết hạn; nếu thất bại logout. 403 không refresh. 410 guest hết phiên: quay join, không gửi lại order.
- Scope: G chỉ session của mình; W theo bàn/ca được phép; K theo station; C theo nhiệm vụ thanh toán; O theo quán. Không trả thông tin của session khác. BE cần kiểm tra thực thể chéo phiên trong transaction, không dựa vào FE hoặc chỉ RLS.

## 3. Kiểu dữ liệu và trạng thái

Các DTO dưới đây là hợp đồng wire (không phải entity PostgreSQL). `[]` là mảng; `?` optional; `| null` nullable. Bảng endpoint viết trường dưới dạng `name:Type`, path params UUID trừ provider; query là tùy chọn nếu ghi dấu ?. Không gửi server-generated ID, giá vốn, tổng tiền hoặc trạng thái tùy ý trong POST.

### 3.1 Trạng thái nghiệp vụ chuẩn

| Đối tượng | Giá trị enum | Chuyển trạng thái |
|---|---|---|
| Profile.status | active, inactive | owner quản lý; inactive không truy cập |
| Table.state | available, occupied, awaiting_payment, cleaning | available → occupied → awaiting_payment → cleaning → available; void an toàn về occupied |
| Session.state | active, checkout, review, closed | active → checkout → closed; ngoại lệ review; checkout → active chỉ void an toàn |
| Order item.state | pending, accepted, preparing, ready, served, cancelled | pending → accepted → preparing → ready → served; cancelled chỉ quy tắc hủy |
| Reservation.state | held, consumed, released | held → consumed/released đúng một lần |
| Service request.state | new, claimed, in_progress, completed | claim nguyên tử, chỉ assignee xử lý; owner giám sát |
| Cancel request.state | pending, approved, rejected | hủy trước start có thể approved tự động |
| Invoice.state | pending, paid, review, void | paid không sửa snapshot |
| Payment request.state | pending, paid, review, void, expired | review cho mismatch/late; expired không tự xóa nợ; paid terminal |
| Cash shift.state | open, closed | một ca mở/thu ngân |
| Analytics run.state | queued, running, completed, failed | job chạy ngoài transaction |
| Recommendation.state | pending, approved, rejected | không tự đổi giá/mua hàng |
| AI thread.state | active, closed | đọc/xóa theo guest và TTL |

Giá trị enum này là đề xuất khớp logic SRS; BE mapping hoặc migration nếu schema hiện tại khác. FE không suy diễn `ready` = `served` hoặc `checkout` = `paid`.

### 3.2 DTO dùng chung (TypeScript)

```ts
type Role = "owner" | "waiter" | "kitchen" | "cashier";
type Staff = { id: UUID; fullName: string; email: string; phone: string|null; status: "active"|"inactive"; roles: Role[] };
type StaffAuth = { accessToken:string; expiresAt:DateTime; profile:Staff };
type GuestAuth = { accessToken:string; expiresAt:DateTime; guestId:UUID; sessionId:UUID; tableId:UUID; tableCode:string };
type Table = { id:UUID; code:string; area:string|null; capacity:number; active:boolean; state:"available"|"occupied"|"awaiting_payment"|"cleaning"; currentSessionId:UUID|null };
type Session = { id:UUID; tableId:UUID; state:"active"|"checkout"|"review"|"closed"; version:number; openedAt:DateTime; paidAt:DateTime|null; closedAt:DateTime|null; subtotalVnd:Vnd };
type Category = { id:UUID; name:string; sortOrder:number; active:boolean };
type Option = { id:UUID; name:string; priceDeltaVnd:number; active:boolean };
type OptionGroup = { id:UUID; name:string; minSelect:number; maxSelect:number; active:boolean; options:Option[] };
type Availability = { menuItemId:UUID; available:boolean; maxServings:number|null; reason:"manual_closed"|"out_of_stock"|"recipe_missing"|"inactive"|null; asOf:DateTime };
type MenuItem = { id:UUID; categoryId:UUID; stationId:UUID; name:string; description:string|null; imageUrl:string|null; basePriceVnd:Vnd; tags:string[]; allergenCodes:string[]; allergensKnown:boolean; prepMinutes:number|null; active:boolean; optionGroups:OptionGroup[]; availability:Availability };
type Selection = { optionId:UUID; quantity:number };
type CartItem = { menuItemId:UUID; quantity:number; options:Selection[]; notes?:string; allergenCodes?:string[] };
type QuoteLine = { menuItemId:UUID; quantity:number; unitPriceVnd:Vnd; lineTotalVnd:Vnd; available:boolean; warnings:string[] };
type Quote = { quoteId:UUID; expiresAt:DateTime; items:QuoteLine[]; subtotalVnd:Vnd; totalVnd:Vnd; canSubmit:boolean };
type Eta = { itemId:UUID|null; menuItemId:UUID|null; lowMinutes:number|null; highMinutes:number|null; asOf:DateTime; confidence:"low"|"medium"|"high"|"unknown"; source:string };
type OrderItem = { id:UUID; menuItemId:UUID; name:string; quantity:number; unitPriceVnd:Vnd; lineTotalVnd:Vnd; options:{optionId:UUID; name:string; quantity:number; priceDeltaVnd:number}[]; notes:string|null; allergenCodes:string[]; state:"pending"|"accepted"|"preparing"|"ready"|"served"|"cancelled"; version:number; eta:Eta|null; acceptedAt:DateTime|null; startedAt:DateTime|null; readyAt:DateTime|null; servedAt:DateTime|null };
type Order = { id:UUID; sessionId:UUID; createdAt:DateTime; items:OrderItem[]; subtotalVnd:Vnd };
type ServiceRequest = { id:UUID; sessionId:UUID; tableCode:string; itemId:UUID|null; type:"assistance"|"menu_advice"|"order_status"|"other"; message:string|null; state:"new"|"claimed"|"in_progress"|"completed"; assigneeId:UUID|null; version:number; createdAt:DateTime; completedAt:DateTime|null };
type CancelRequest = { id:UUID; itemId:UUID; quantity:number; reason:string; state:"pending"|"approved"|"rejected"; feeVnd:Vnd; version:number };
type Ingredient = { id:UUID; name:string; baseUnit:string; reorderPoint:Decimal; allergenCodes:string[]; active:boolean };
type Balance = { ingredientId:UUID; onHand:Decimal; reservedQuantity:Decimal; availableQuantity:Decimal; avgCostVnd:Decimal; version:number; lowStock:boolean; asOf:DateTime };
type RecipeLine = { ingredientId:UUID; quantityBase:Decimal };
type Recipe = { id:UUID; menuItemId:UUID; version:number; yieldQuantity:Decimal; lines:RecipeLine[] };
type Receipt = { id:UUID; supplierId:UUID|null; receivedAt:DateTime; lines:{ingredientId:UUID; quantityBase:Decimal; costPerBaseVnd:Decimal}[]; totalVnd:Vnd };
type StockMovement = { id:UUID; ingredientId:UUID; type:string; signedQuantity:Decimal; unitCostVnd:Decimal; reason:string|null; occurredAt:DateTime };
type InvoiceLine = { id:UUID; itemId:UUID|null; type:"item"|"cancel_fee"|"discount"|"adjustment"; label:string; quantity:number; amountVnd:number };
type Invoice = { id:UUID; sessionId:UUID; version:number; state:"pending"|"paid"|"review"|"void"; lines:InvoiceLine[]; totalVnd:Vnd; paidAt:DateTime|null };
type PaymentRequest = { id:UUID; invoiceId:UUID; method:"transfer"|"cash"; amountVnd:Vnd; paymentCode:string; state:"pending"|"paid"|"review"|"void"|"expired"; version:number; expiresAt:DateTime|null; qr:{imageUrl:string; reference:string}|null };
type Payment = { id:UUID; invoiceId:UUID; requestId:UUID; method:"transfer"|"cash"; signedAmountVnd:number; paidAt:DateTime };
type Checkout = { invoice:Invoice; paymentRequest:PaymentRequest; receiptToken:string };
type CashShift = { id:UUID; cashierId:UUID; state:"open"|"closed"; openingVnd:Vnd; expectedVnd:Vnd; countedVnd:Vnd|null; differenceVnd:number|null; openedAt:DateTime; closedAt:DateTime|null };
type Expense = { id:UUID; category:string; amountVnd:Vnd; incurredAt:DateTime; note:string|null; active:boolean };
type ReportPeriod = { from:string; to:string; granularity:"day"|"week"|"month" };
type RevenuePoint = { period:string; netRevenueVnd:Vnd; paidInvoiceCount:number };
type ProfitPoint = { period:string; netRevenueVnd:Vnd; cogsVnd:Vnd; grossProfitVnd:number; wasteVnd:Vnd; expensesVnd:Vnd; estimatedProfitVnd:number };
type AiPreferences = { taste:string[]; dietary:string[]; allergenCodes:string[]; budgetVnd:Vnd|null; partySize:number|null; mealType:string|null };
type AiThread = { id:UUID; state:"active"|"closed"; expiresAt:DateTime };
type AiAnswer = { messageId:UUID; answer:string; itemCards:{menuItemId:UUID; reason:string}[]; eta:Eta[]; actions:{type:"open_menu"|"request_staff"; itemId?:UUID}[]; asOf:DateTime };
```

**Quy tắc:** tiền snapshot từ server; notes không thay công thức; `quantity` là số nguyên dương; option quantity tính trên một đơn vị món; decimal > 0 cho nhập kho (điều chỉnh có dấu). Guest không nhận DTO staff, Balance, Recipe, giá vốn; DTO item khách không lộ dữ liệu nội bộ. Các trường version được dùng để chống stale update; nếu DB chưa có version tương ứng thì thêm hoặc dùng cơ chế optimistic locking tương đương trước khi công bố route.

## 4. Danh mục endpoint đầy đủ

Prefix mọi đường dẫn là `/api/v1`. **I**: bắt buộc header Idempotency-Key. **V**: body version (số nguyên hiện tại). Status trong cột trả về là status thành công; lỗi chung (400/401/403/404/429/500/503) ở mục 7 áp dụng tùy route. Lỗi trong cột cuối là lỗi nghiệp vụ thêm; STATE_CONFLICT, VERSION_CONFLICT (route V), IDEMPOTENCY_CONFLICT/IDEMPOTENCY_IN_PROGRESS (route I) cũng áp dụng theo thao tác; client phải xử lý code chứ không đoán theo message.

Các nhóm API-01 đến API-56 giữ mã của SRS; nhóm EXT là đề xuất bổ sung để đóng luồng FE. Mỗi dòng là một method + path cụ thể, không dùng URL rút gọn. Danh mục chứa cả P1/P2; P0 triển khai trước theo lộ trình SRS. GET list mặc định phân trang nếu dùng Page<T>. Request không có body ghi —. Các cấu trúc inline là JSON shape; tham chiếu DTO tại 3.2.


**Kiểu trường viết rút gọn ở bảng:** `id`, mọi khóa kết thúc bằng `Id` và `*Ids` là UUID/UUID[]; `version`, `quantity`, `capacity`, `partySize`, `sortOrder`, `page`, `limit`, `*Count` là integer; `*Vnd` là Vnd trừ decimal đã ghi rõ; `active`, `manualClosed`, `confirmed`, `availableOnly`, `lowStock`, `unreadOnly` là boolean; các trường `*At` là DateTime; `tags`, `allergenCodes` là string[]; `from`, `to` là date; name/code/reason/description/message/note/area/q/unit/contact/reference/cursor đều string. Các enum dùng đúng giá trị ở mục 3.1 hoặc ghi trong route. Query array dùng param lặp, ví dụ `tags=spicy&tags=coffee`. Các trường optional chưa ghi mặc định theo cấu hình server; FE không tự suy diễn. Mọi ID trong body thuộc cùng quán và phạm vi được xác thực. Mọi lần tạo qua I phải có key hợp lệ; thiếu key trả VALIDATION_ERROR.

### M01 — Auth / Staff

| ID | Method + path | Quyền | Request | HTTP + data | Mã lỗi nghiệp vụ |
|---|---|---|---|---|---|
| API-01a | POST /auth/login | PUB | {email:string,password:string} | 200 StaffAuth + refresh cookie | AUTH_INVALID_CREDENTIALS, AUTH_ACCOUNT_INACTIVE |
| API-01b | POST /auth/refresh | PUB + refresh cookie | — | 200 StaffAuth + rotated cookie | AUTH_REFRESH_INVALID, AUTH_ACCOUNT_INACTIVE |
| API-01c | POST /auth/logout | S / refresh cookie | — | 200 null; revoke cookie | — |
| API-02a | POST /auth/password/reset | PUB | {email:string} | 200 null | — |
| API-02b | POST /auth/password/change | PUB + reset token | {resetToken:string,newPassword:string} | 200 null | AUTH_RESET_INVALID |
| EXT-01 | GET /auth/me | S | — | 200 Staff | AUTH_ACCOUNT_INACTIVE |
| API-03a | GET /staff | O | query: page,limit,status?,q? | 200 Page&lt;Staff&gt; | — |
| API-03b | POST /staff | O | {email,fullName,phone?,roles:Role[]} | 201 Staff; tạo/invite auth user | STAFF_EMAIL_EXISTS |
| API-03c | GET /staff/:id | O | — | 200 Staff | — |
| API-03d | PATCH /staff/:id | O | {fullName?,phone?,status?,roles?:Role[]} | 200 Staff | STAFF_LAST_OWNER |
| API-04 | POST /guest/session/join | PUB | {tableQr:string,joinCode:string} | 200 GuestAuth | AUTH_QR_INVALID, SESSION_NOT_ACTIVE, SESSION_EXPIRED |

Login/reset không tiết lộ mật khẩu hoặc refresh token trong DTO. Tạo staff phải xử lý bù nếu Supabase Auth thành công nhưng DB thất bại; không giữ admin/service key trong FE. `fullName`/status mapping theo schema profiles bạn đang xây dựng, không phải yêu cầu đổi thành display_name/active.

### M02 — Tables / Sessions

| ID | Method + path | Quyền | Request | HTTP + data | Mã lỗi nghiệp vụ |
|---|---|---|---|---|---|
| API-05a | GET /tables | W,C,O | query: area?,state?,page,limit | 200 Page&lt;Table&gt; | — |
| API-05b | POST /tables | O | {code:string,area?:string,capacity:number} | 201 Table | TABLE_CODE_EXISTS |
| API-05c | GET /tables/:id | W,C,O | — | 200 Table | — |
| API-05d | PATCH /tables/:id | O | {code?,area?,capacity?,active?} | 200 Table | TABLE_BUSY, TABLE_CODE_EXISTS |
| API-06 | POST /tables/:id/qr/rotate | O, I | — | 200 {tableId,qrUrl,rotatedAt} | TABLE_BUSY |
| API-07 | POST /tables/:id/sessions | W, I | {partySize:number} | 201 {session:Session,joinCode,joinExpiresAt} | TABLE_BUSY, TABLE_INACTIVE |
| API-08 | GET /sessions/current | G,W,C,O | query: sessionId? (bắt buộc W/C/O; G suy token) | 200 Session | SESSION_EXPIRED |
| API-09a | POST /sessions/:id/close | W,O, I,V | {version,reason?:string} | 200 Session | SESSION_UNPAID, STATE_CONFLICT |
| API-09b | POST /tables/:id/clean | W,O, I | {sessionId:UUID} | 200 Table | SESSION_UNPAID, STATE_CONFLICT |

Phiên đã paid đóng do settlement transaction. close dùng cho hoàn tất an toàn/ngoại lệ theo quyền, không thay settlement. clean chỉ sau khách rời bàn và invoice đã xử lý; không cho bàn occupied mở phiên mới.

### M03 — Menu

| ID | Method + path | Quyền | Request | HTTP + data | Mã lỗi nghiệp vụ |
|---|---|---|---|---|---|
| API-10a | GET /menu | G,S | query: categoryId?,q?,availableOnly?,tags?,page,limit | 200 {categories:Category[],items:MenuItem[],page,limit,total} | — |
| API-10b | GET /menu/:id | G,S | — | 200 MenuItem | MENU_UNAVAILABLE |
| API-11a | POST /admin/categories | O | {name,sortOrder?,active?} | 201 Category | MENU_NAME_EXISTS |
| API-11b | PATCH /admin/categories/:id | O | {name?,sortOrder?,active?} | 200 Category | MENU_NAME_EXISTS |
| API-12a | POST /admin/menu | O | {categoryId,stationId,name,description?,imagePath?,basePriceVnd,tags?,prepMinutes?,active?,manualClosed?} | 201 MenuItem &amp; {manualClosed:boolean,version:number} | MENU_RECIPE_INVALID |
| API-12b | PATCH /admin/menu/:id | O | các trường của POST optional | 200 MenuItem &amp; {manualClosed:boolean,version:number} | MENU_RECIPE_INVALID |
| API-13a | PUT /admin/menu/:id/options | O,V | {version,groups:OptionGroupInput[]} | 200 {version,optionGroups:OptionGroup[]} | VERSION_CONFLICT, MENU_OPTION_INVALID |
| API-13b | PUT /admin/menu/:id/recipe | O,V | {version,yieldQuantity:Decimal,lines:RecipeLine[]} | 200 Recipe (version mới) | VERSION_CONFLICT, MENU_RECIPE_INVALID |
| EXT-02a | GET /admin/categories | O | query: page,limit | 200 Page&lt;Category&gt; | — |
| EXT-02b | GET /admin/menu | O | query: page,limit,q?,active? | 200 Page&lt;MenuItem & {manualClosed:boolean,version:number}&gt; | — |
| EXT-02c | GET /admin/menu/:id/recipe | O | — | 200 Recipe | MENU_RECIPE_MISSING |
| EXT-02d | GET /admin/stations | O,K | — | 200 {id,name,capacity,active}[] | — |

`OptionGroupInput = {id?:UUID,name:string,minSelect:number,maxSelect:number,active:boolean,options: {id?:UUID,name:string,priceDeltaVnd:number,active:boolean,recipeDeltas?:{ingredientId:UUID,deltaQuantity:Decimal}[]}[]}`. PUT gửi nguyên cấu hình, BE tạo version mới/soft deactivate, giữ snapshot cũ. Với options, version là version cấu hình menu trả trong API admin; với recipe, version là version recipe hiện hành (không dùng version menu); nhóm mới bỏ id. Ảnh gửi imagePath từ Storage upload có kiểm quyền (upload contract chốt theo cấu hình Storage), API trả URL an toàn. Menu admin có manualClosed/version, route GET recipe trả version để save. Nếu chưa có recipe, hỗ trợ version=0 khởi tạo. Menu hết vẫn hiện để FE disable nút, 404 chỉ khi không được phép xem/không tồn tại. API-10b không trả lỗi MENU_UNAVAILABLE chỉ vì stock=0; chỉ dùng cho món đã ngừng bán/không hiện menu.

### M04 — Orders / Cart

| ID | Method + path | Quyền | Request | HTTP + data | Mã lỗi nghiệp vụ |
|---|---|---|---|---|---|
| API-14 | POST /orders/quote | G,W | {sessionId?:UUID,items:CartItem[]} | 200 Quote | MENU_OPTION_INVALID, SESSION_NOT_ACTIVE |
| API-15 | POST /orders | G,W, I | {sessionId?:UUID,quoteId:UUID,items:CartItem[]} | 201 Order | QUOTE_EXPIRED, ORDER_PRICE_CHANGED, OUT_OF_STOCK, MENU_UNAVAILABLE, SESSION_NOT_ACTIVE, ORDER_LIMIT_EXCEEDED |
| API-16a | GET /orders/current | G,W,K,C,O | query: sessionId? (staff bắt buộc), page,limit | 200 Page&lt;Order&gt; (theo scope) | SESSION_EXPIRED |
| API-16b | GET /orders/:id | G,W,K,C,O | — | 200 Order (theo scope) | SESSION_EXPIRED |
| API-17 | PATCH /orders/items/:id/notes | G,W,V | {notes:string,version} | 200 OrderItem | VERSION_CONFLICT, ORDER_ITEM_LOCKED |

Quote kiểm tra giá và số suất hiện tại, không giữ kho; canSubmit=false và warnings khi không khả dụng. POST /orders kiểm tra lại toàn bộ giỏ, giữ nguyên liệu trong cùng transaction, không tin tổng tiền từ client; không nhận qty âm, notes quá dài, hoặc option không thuộc món. SessionId từ G nếu có phải khớp token, với W bắt buộc. Lưu/đối chiếu quote snapshot/TTL bằng storage server hoặc token ký xác thực; cơ chế cần hiện thực. Giỏ hàng FE local; không có API giỏ riêng. Trạng thái ORDER hiển thị dựa trên từng item, không dùng status order độc lập.

### M05 — Service requests

| ID | Method + path | Quyền | Request | HTTP + data | Mã lỗi nghiệp vụ |
|---|---|---|---|---|---|
| API-18 | POST /service-requests | G, I | {type,message?,itemId?:UUID} | 201 ServiceRequest | SESSION_EXPIRED, SERVICE_DUPLICATE |
| API-19 | GET /service-requests | W,O | query: state?,tableId?,from?,to?,page,limit | 200 Page&lt;ServiceRequest&gt; | — |
| API-20 | PATCH /service-requests/:id/status | W,V,I | {state:"claimed" hoặc "in_progress" hoặc "completed",version} | 200 ServiceRequest | VERSION_CONFLICT, SERVICE_ALREADY_CLAIMED, STATE_CONFLICT |
| EXT-03 | GET /service-requests/current | G | query: page,limit | 200 Page&lt;ServiceRequest&gt; (phiên) | SESSION_EXPIRED |

itemId nếu có phải cùng phiên. Backend tự gán assignee từ staff claim, FE không gửi userId. Rate limit + tránh spam theo type/bàn; không tự tạo nhiều yêu cầu vì retry.

### M06 — Kitchen

| ID | Method + path | Quyền | Request | HTTP + data | Mã lỗi nghiệp vụ |
|---|---|---|---|---|---|
| API-21 | GET /kitchen/queue | K,O | query: stationId?,state?,page,limit | 200 Page&lt;OrderItem & {tableCode,orderCreatedAt,orderId}&gt; | — |
| API-22 | POST /kitchen/items/:id/ack-allergy | K,V,I | {version,acknowledged:true} | 200 OrderItem | VERSION_CONFLICT, STATE_CONFLICT |
| API-23a | POST /kitchen/items/:id/accept | K,V,I | {version,quantity?} | 200 {items:OrderItem[]} | VERSION_CONFLICT, STATE_CONFLICT, STOCK_RESERVATION_EXPIRED |
| API-23b | POST /kitchen/items/:id/start | K,V,I | {version,quantity?} | 200 {items:OrderItem[]} | VERSION_CONFLICT, ALLERGY_ACK_REQUIRED, STOCK_RESERVATION_EXPIRED, STATE_CONFLICT |
| API-23c | POST /kitchen/items/:id/ready | K,V,I | {version,quantity?} | 200 {items:OrderItem[]} | VERSION_CONFLICT, STATE_CONFLICT |
| API-24 | POST /orders/items/:id/serve | W,V,I | {version,quantity?} | 200 {items:OrderItem[]} | VERSION_CONFLICT, STATE_CONFLICT |
| EXT-04 | POST /kitchen/items/:id/report-shortage | K,I,V | {version,reason:string} | 201 {incidentId:UUID,item:OrderItem} | STATE_CONFLICT |

quantity bỏ qua = toàn bộ item; khi xử lý một phần, BE tách lot/item và chia snapshot/reservation đúng, trả tất cả item bị ảnh hưởng; MVP có thể giới hạn thao tác toàn dòng và 422 PARTIAL_QUANTITY_UNSUPPORTED nếu chưa làm partial. Start mới consume kho; không trừ lần nữa ở ready/served/payment. Report-shortage tạo sự kiện/cảnh báo có audit để owner kiểm kê, không trực tiếp sửa tồn hoặc đánh dấu hủy.

### M07 — Cancel & exception

| ID | Method + path | Quyền | Request | HTTP + data | Mã lỗi nghiệp vụ |
|---|---|---|---|---|---|
| API-25 | POST /orders/items/:id/cancel-requests | G,W,I | {quantity,reason,acceptFee?:boolean,expectedFeeVnd?:Vnd} | 201 CancelRequest (approved hoặc pending) | ORDER_ITEM_LOCKED, CANCEL_FEE_CHANGED, CANCEL_QTY_INVALID |
| API-26 | PATCH /cancel-requests/:id/decision | K,O,V,I | {version,decision:"approve" hoặc "reject",reason,feeVnd?:Vnd} | 200 {request:CancelRequest,items:OrderItem[]} | VERSION_CONFLICT, CANCEL_ALREADY_DECIDED, STATE_CONFLICT |
| API-27 | POST /sessions/:id/abandon | O,I,V | {version,reason,resolution:"review"} | 200 Session | STATE_CONFLICT |
| EXT-05 | GET /cancel-requests | K,O,W | query: state?,sessionId?,page,limit | 200 Page&lt;CancelRequest&gt; | — |

Không chấp nhận fee client gửi làm giá authoritative; K chỉ xử lý hủy theo policy, không tự sửa fee, O mới có quyền điều chỉnh có audit. Nếu phí thay đổi so với khách đã xác nhận, cần chấp thuận lại trước áp dụng hoặc owner review. Hủy trước start release; sau start không hoàn tồn giả, phải ghi nhận giá vốn/hao hụt hợp lý.

### M08 — Inventory

| ID | Method + path | Quyền | Request | HTTP + data | Mã lỗi nghiệp vụ |
|---|---|---|---|---|---|
| API-28a | GET /inventory/ingredients | O | query: q?,active?,page,limit | 200 Page&lt;Ingredient&gt; | — |
| API-28b | POST /inventory/ingredients | O | {name,baseUnit,reorderPoint:Decimal,allergenCodes?:string[],active?} | 201 Ingredient | INV_UNIT_INVALID, INV_NAME_EXISTS |
| API-28c | GET /inventory/ingredients/:id | O | — | 200 Ingredient | — |
| API-28d | PATCH /inventory/ingredients/:id | O | {name?,reorderPoint?,allergenCodes?,active?} | 200 Ingredient | INV_NAME_EXISTS, INV_IN_USE |
| API-29 | POST /inventory/receipts | O,I | {supplierId?:UUID,receivedAt?:DateTime,lines:{ingredientId,quantity:Decimal,unit,costPerUnitVnd:Decimal}[]} | 201 Receipt | INV_UNIT_INVALID, INV_QUANTITY_INVALID |
| API-30a | POST /inventory/adjustments | O,I | {ingredientId,signedQuantity:Decimal,unit,reason,reference?} | 201 {movement:StockMovement,balance:Balance} | INV_NEGATIVE_STOCK, INV_UNIT_INVALID |
| API-30b | POST /inventory/waste | O,I | {ingredientId,quantity:Decimal,unit,reason,reference?} | 201 {movement:StockMovement,balance:Balance} | INV_NEGATIVE_STOCK, INV_UNIT_INVALID |
| API-31a | GET /inventory/balances | O | query: ingredientId?,lowStock?,page,limit | 200 Page&lt;Balance&gt; | — |
| API-31b | GET /inventory/movements | O | query: ingredientId?,from?,to?,type?,page,limit | 200 Page&lt;StockMovement&gt; | REPORT_RANGE_INVALID |
| API-32 | GET /menu/availability | G,S | query: menuItemId?,quantity? (default 1),optionIds? (lặp query, mỗi ID một lần) | 200 Availability[] | MENU_OPTION_INVALID |
| EXT-06a | GET /inventory/ingredients/:id/conversions | O | — | 200 {inputUnit,multiplier:Decimal}[] | — |
| EXT-06b | PUT /inventory/ingredients/:id/conversions | O | {conversions:{inputUnit,multiplier:Decimal}[]} | 200 {inputUnit,multiplier:Decimal}[] | INV_UNIT_INVALID |
| EXT-06c | GET /inventory/suppliers | O | query: page,limit,q? | 200 Page&lt;{id,name,contact,active}&gt; | — |
| EXT-06d | POST /inventory/suppliers | O | {name,contact?} | 201 {id,name,contact,active} | — |
| EXT-06e | PATCH /inventory/suppliers/:id | O | {name?,contact?,active?} | 200 {id,name,contact,active} | — |
| EXT-06f | GET /inventory/receipts | O | query: supplierId?,from?,to?,page,limit | 200 Page&lt;Receipt&gt; | REPORT_RANGE_INVALID |
| EXT-06g | GET /inventory/receipts/:id | O | — | 200 Receipt | — |

API-33 là job expire-reservations, refresh-availability; internal SYS, không có endpoint công khai. Tính khả dụng = onHand - reserved; lock theo ingredient ID tăng dần, kiểm tổng nhu cầu; menu/availability kiểm cơ bản với option một đơn vị; quote là kiểm đầy đủ (kể cả nhiều option). CostPerUnitVnd là giá trên đơn vị nhập, BE quy đổi costPerBaseVnd. Điều chỉnh âm không được làm available âm. Không đổi baseUnit khi đã có lịch sử. OCR, bán thành phẩm và kiểm kê quy mô lớn để backlog/đặc tả riêng; chưa thêm endpoint OCR vào API v1 này.

### M09 — Billing / Payment

| ID | Method + path | Quyền | Request | HTTP + data | Mã lỗi nghiệp vụ |
|---|---|---|---|---|---|
| API-34 | POST /sessions/:id/checkout | G,I | {method:"transfer" hoặc "cash"} | 201 Checkout | CHECKOUT_ITEMS_PENDING, CHECKOUT_EMPTY, SESSION_NOT_ACTIVE, PAYMENT_REQUEST_ACTIVE, PAYMENT_PROVIDER_UNAVAILABLE |
| API-35 | GET /payments/requests/:id | G,C,O hoặc receipt token | — | 200 PaymentRequest | SESSION_EXPIRED |
| API-36 | POST /webhooks/payments/:provider | P | raw signed event theo provider | ack theo provider (không envelope chung) | PAYMENT_WEBHOOK_INVALID, PAYMENT_EVENT_CONFLICT |
| API-37 | POST /payments/requests/:id/cash-confirm | C,I | {receivedVnd:Vnd} | 200 {payment:Payment,invoice:Invoice,changeVnd:Vnd} | CASH_INSUFFICIENT, CASH_SHIFT_REQUIRED, PAYMENT_ALREADY_PAID, PAYMENT_METHOD_INVALID, STATE_CONFLICT |
| API-38a | GET /payments/reconciliation | C,O | query: state?,from?,to?,page,limit | 200 Page&lt;{id,state,amountVnd,reference,receivedAt,reason}&gt; | — |
| API-38b | POST /payments/reconciliation/:id/resolve | O,I | {decision:"match" hoặc "reject" hoặc "review",invoiceId?:UUID,reason} | 200 {id,state,invoiceId:UUID hoặc null} | PAYMENT_AMOUNT_MISMATCH, PAYMENT_ALREADY_PAID, STATE_CONFLICT |
| API-39 | POST /payments/requests/:id/void | G,C,I,V | {reason,version} | 200 {paymentRequest:PaymentRequest,session:Session} | VERSION_CONFLICT, PAYMENT_ALREADY_PAID, PAYMENT_VOID_UNSAFE |
| API-40a | GET /invoices/:id | G,C,O hoặc receipt token | — | 200 Invoice | SESSION_EXPIRED |
| API-40b | GET /invoices/:id/print | G,C,O hoặc receipt token | — | 200 Invoice (dữ liệu để FE render/in) | SESSION_EXPIRED |
| API-41a | POST /cash-shifts/open | C,I | {openingVnd:Vnd} | 201 CashShift | CASH_SHIFT_ALREADY_OPEN |
| API-41b | POST /cash-shifts/:id/close | C,I | {countedVnd:Vnd,notes?:string} | 200 CashShift | CASH_SHIFT_NOT_OPEN |
| EXT-07a | GET /payments/requests | C,O | query: method?,state?,page,limit,sessionId? | 200 Page&lt;PaymentRequest & {tableCode,createdAt}&gt; | — |
| EXT-07b | GET /cash-shifts/current | C | — | 200 CashShift hoặc null | — |
| EXT-07c | GET /invoices | C,O | query: state?,from?,to?,page,limit | 200 Page&lt;Invoice&gt; | REPORT_RANGE_INVALID |

**Receipt-only token:** checkout trả receiptToken ngẫu nhiên/được ký có scope invoiceId + requestId, TTL đề xuất 30 phút (chốt khi triển khai); dùng Bearer thay guest token cho GET payment/invoice/print kể cả guest bị thu hồi sau paid; không dùng để tạo order, xem bảng, void hoặc nhận realtime rộng. FE không lưu token trong URL. BE không lộ tài khoản ngân hàng nhạy cảm trong log.

Checkout chỉ cho phép khi không còn item đang chờ/chế biến/giao (served/cancelled) và có khoản phải thu; exception quản lý xử lý riêng. Tạo snapshot, khóa phiên và request, tiền VND nguyên. Nếu đã tồn tại request cùng phương thức, FE đọc request cũ thay vì tạo lại; cùng key replay trả nguyên kết quả. Cashier chỉ xác nhận cash, số tiền nhận phải đủ, changeVnd = receivedVnd - totalVnd, invoice ghi đúng tổng phải thu. Không dùng ảnh chụp chuyển khoản làm xác nhận. Adapter verify signature, reference, amount, account, unique transaction; duplicate event ack thành công, mismatch/late vào review; không settle hai lần, không ghi double revenue. Không nhận route FE "confirm transfer" trực tiếp. Provider chưa chốt — test sandbox hoặc adapter giả có nhãn, không gọi đó là xác nhận giao dịch thật. Refund ngoài v1, không dùng resolve để ép một giao dịch sai tiền thành paid.

### M10 — Reports / Expenses

| ID | Method + path | Quyền | Request | HTTP + data | Mã lỗi nghiệp vụ |
|---|---|---|---|---|---|
| API-42a | GET /reports/revenue | O | query: from,to,granularity?,method? | 200 {period:ReportPeriod,points:RevenuePoint[],total:RevenuePoint} | REPORT_RANGE_INVALID |
| API-42b | GET /reports/profit | O | query: from,to,granularity? | 200 {period:ReportPeriod,points:ProfitPoint[],total:ProfitPoint,estimated:true} | REPORT_RANGE_INVALID |
| API-42c | GET /reports/operations | O | query: from,to,granularity? | 200 {period:ReportPeriod,orders,servedItems,avgPrepMinutes:number hoặc null,topItems:{menuItemId,name,quantity,revenueVnd}[]} | REPORT_RANGE_INVALID |
| API-43a | GET /expenses | O | query: from?,to?,category?,page,limit | 200 Page&lt;Expense&gt; | REPORT_RANGE_INVALID |
| API-43b | POST /expenses | O,I | {category,amountVnd,incurredAt,note?} | 201 Expense | EXPENSE_INVALID |
| API-43c | PATCH /expenses/:id | O | {category?,amountVnd?,incurredAt?,note?,active?,reason} | 200 Expense | EXPENSE_INVALID |
| API-44 | GET /reports/export | O | query: type:"revenue" hoặc "profit" hoặc "operations" hoặc "inventory",from,to,format:"csv" hoặc "xlsx" | 200 binary; Content-Disposition | REPORT_RANGE_INVALID, EXPORT_TOO_LARGE |

RevenuePoint.total.period/ProfitPoint.total.period = "total". Granularity mặc định day; kỳ báo cáo dựa paidAt theo giờ VN. COGS dùng giá vốn snapshot xuất, phân loại hao hụt không trừ hai lần, estimatedProfitVnd = grossProfitVnd - wasteVnd - expensesVnd. Export lỗi trả envelope JSON; FE kiểm Content-Type. Không tuyên bố lợi nhuận thực nếu thiếu chi phí.

### M11 — Analytics / kinh doanh (P1/P2 theo SRS)

| ID | Method + path | Quyền | Request | HTTP + data | Mã lỗi nghiệp vụ |
|---|---|---|---|---|---|
| API-45a | POST /analytics/runs | O,I | {model:"menu_engineering" hoặc "forecast" hoặc "abc" hoặc "association" hoặc "operations",from,to,params?:object} | 202 {id,model,state:"queued",dataCutoff} | ANALYTICS_INSUFFICIENT_DATA, REPORT_RANGE_INVALID |
| API-45b | GET /analytics/runs | O | query: state?,model?,page,limit | 200 Page&lt;AnalyticsRun&gt; | — |
| API-45c | GET /analytics/runs/:id | O | — | 200 AnalyticsRun | — |
| API-46a | GET /recommendations | O | query: state?,runId?,page,limit | 200 Page&lt;Recommendation&gt; | — |
| API-46b | PATCH /recommendations/:id | O | {decision?:"approve" hoặc "reject",evaluation?:object,reason?} | 200 Recommendation | STATE_CONFLICT |

`AnalyticsRun = {id,model,state,periodStart,periodEnd,dataCutoff,metrics:object|null,createdAt}`; `Recommendation = {id,runId,type,subjectId:UUID|null,explanation:object,state,evaluation:object|null}`. params, metrics, evaluation là object mở theo model, FE không phụ thuộc trường chưa ghi schema; cần thêm schema version cho từng mô hình trước thực hiện P1. Không tự cập nhật giá, số lượng mua từ khuyến nghị.

### M12 — Settings / Notifications / System

| ID | Method + path | Quyền | Request | HTTP + data | Mã lỗi nghiệp vụ |
|---|---|---|---|---|---|
| API-47a | GET /settings | O | — | 200 {version,values:Settings} | — |
| API-47b | PATCH /settings | O,V | {version,values:Partial&lt;Settings&gt;} | 200 {version,values:Settings} | VERSION_CONFLICT, SETTINGS_KEY_INVALID |
| API-48a | GET /notifications | S | query: cursor?,limit?,unreadOnly? | 200 CursorPage&lt;Notification&gt; | — |
| API-48b | GET /audit-logs | O | query: cursor?,limit?,entityType?,entityId?,from?,to? | 200 CursorPage&lt;AuditLog&gt; | — |
| EXT-08a | GET /settings/public | PUB | — | 200 {restaurantName,currency:"VND",timezone:"Asia/Ho_Chi_Minh",aiEnabled} | — |
| EXT-08b | PATCH /notifications/:id/read | S | — | 200 Notification | — |

`Settings = {restaurantName:string,openingHours:object,stockReservationMinutes:number,guestTokenMinutes:number,aiEnabled:boolean}` (openingHours = object có schema thống nhất theo lịch mở quán trước code). `Notification = {id,eventType,refId,createdAt,readAt:DateTime|null}`; `AuditLog = {id,actorId:UUID|null,action,entityType,entityId,createdAt,details:object}` (redacted). Whitelist fields; không có secret trong Settings. API-49 là job backup-restore-drill, outbox-publish, daily-summary (SYS, không public). Health check hiện tại của NestJS có thể giữ riêng `/health` và `/health/database`, kiểm chứng route code trước khi dùng.

### M13 — AI Assistant / ETA

| ID | Method + path | Quyền | Request | HTTP + data | Mã lỗi nghiệp vụ |
|---|---|---|---|---|---|
| API-50 | POST /ai/threads | G,I | {locale?:"vi"} | 201 AiThread | AI_DISABLED, AI_RATE_LIMIT |
| API-51 | PUT /ai/preferences | G | AiPreferences (gửi toàn bộ, []/null khi bỏ qua) | 200 AiPreferences | AI_PREFERENCE_INVALID |
| API-52 | POST /ai/threads/:id/messages | G,I | {message:string} | 200 AiAnswer | AI_DISABLED, AI_RATE_LIMIT, AI_UNAVAILABLE, AI_THREAD_EXPIRED |
| API-53a | GET /orders/current/eta | G | query: itemId? | 200 Eta[] | SESSION_EXPIRED |
| API-53b | GET /menu/eta | G | query: menuItemId,quantity? | 200 Eta | MENU_UNAVAILABLE |
| API-54 | POST /ai/threads/:id/handoff | G,I | {confirmed:true,message?,itemId?:UUID} | 201 ServiceRequest | AI_THREAD_EXPIRED, SERVICE_DUPLICATE |
| API-55a | GET /ai/threads/:id | G (owner of thread) | query: page,limit | 200 {thread:AiThread,messages:Page&lt;{id,role:"user" hoặc "assistant",content,createdAt}&gt;} | AI_THREAD_EXPIRED |
| API-55b | DELETE /ai/threads/:id | G (owner of thread) | — | 200 null | AI_THREAD_EXPIRED |
| API-56a | GET /admin/ai/settings | O | — | 200 AiSettings | — |
| API-56b | PATCH /admin/ai/settings | O,V | {version,enabled?,maxMessagesPerSession?,retentionDays?} | 200 AiSettings | VERSION_CONFLICT, SETTINGS_KEY_INVALID |
| API-56c | GET /admin/ai/metrics | O | query: from,to | 200 {messages,errors,handoffs,p95LatencyMs:number hoặc null,tokenCount} | REPORT_RANGE_INVALID |
| EXT-09 | GET /ai/preferences | G | — | 200 AiPreferences | — |

`AiSettings = {version:number,enabled:boolean,maxMessagesPerSession:number,retentionDays:number}`. Model chỉ đọc menu/status/ETA đúng scope, không nhận secret/API key từ FE; ingredient allergy unknown không khẳng định an toàn. Chỉ tạo service_request sau confirmed=true. Không tự order/payment; thiếu data trả ETA null/null confidence unknown, HTTP 200 (không phải lỗi); lỗi mô hình 503, FE fallback sang menu, trạng thái món và gọi nhân viên. 

## 5. Ví dụ đồng bộ FE ↔ BE trong luồng chính

Toàn bộ UUID và giá dưới đây là dữ liệu minh họa; request thực phải lấy ID từ response trước đó. Không dùng chúng làm seed. Các ví dụ JSON viết data rút gọn chỉ ở vị trí có ghi rõ; schema 3.2 là chuẩn đầy đủ.

### 5.1 Join QR

```http
POST /api/v1/guest/session/join
Content-Type: application/json

{"tableQr":"opaque-table-qr","joinCode":"472193"}
```

```json
{
  "success": true,
  "data": {
    "accessToken": "<guest-access-token>",
    "expiresAt": "2026-12-31T05:00:00.000Z",
    "guestId": "11111111-1111-4111-8111-111111111111",
    "sessionId": "22222222-2222-4222-8222-222222222222",
    "tableId": "33333333-3333-4333-8333-333333333333",
    "tableCode": "B01"
  },
  "message": "Tham gia bàn thành công",
  "requestId": "44444444-4444-4444-8444-444444444444"
}
```

FE lưu session context, gọi GET /menu và GET /sessions/current bằng guest token. Bàn không active → 409 SESSION_NOT_ACTIVE (join); hiển thị yêu cầu nhân viên mở bàn. Mã QR/join không hợp lệ → 401 AUTH_QR_INVALID.

### 5.2 Quote, gửi order và lỗi hết nguyên liệu

```http
POST /api/v1/orders/quote
Authorization: Bearer <guest-access-token>
Content-Type: application/json

{
  "items": [
    {
      "menuItemId": "55555555-5555-4555-8555-555555555555",
      "quantity": 2,
      "options": [],
      "notes": "Ít đá"
    }
  ]
}
```

```json
{
  "success":true,
  "data":{
    "quoteId":"66666666-6666-4666-8666-666666666666",
    "expiresAt":"2026-12-31T03:10:00.000Z",
    "items":[{
      "menuItemId":"55555555-5555-4555-8555-555555555555",
      "quantity":2,"unitPriceVnd":35000,"lineTotalVnd":70000,
      "available":true,"warnings":[]
    }],
    "subtotalVnd":70000,"totalVnd":70000,"canSubmit":true
  },
  "message":"Đã tính giá hiện tại",
  "requestId":"44444444-4444-4444-8444-444444444444"
}
```

```http
POST /api/v1/orders
Authorization: Bearer <guest-access-token>
Idempotency-Key: 77777777-7777-4777-8777-777777777777
Content-Type: application/json

{
  "quoteId":"66666666-6666-4666-8666-666666666666",
  "items":[{"menuItemId":"55555555-5555-4555-8555-555555555555","quantity":2,"options":[],"notes":"Ít đá"}]
}
```

Nếu stock không đủ ngay sau quote, BE rollback toàn bộ order và trả 409:
```json
{
  "success":false,"statusCode":409,"code":"OUT_OF_STOCK",
  "message":"Một số món không còn đủ số lượng",
  "details":{
    "items":[{
      "menuItemId":"55555555-5555-4555-8555-555555555555",
      "requestedQuantity":2,
      "availableQuantity":1
    }]
  },
  "requestId":"88888888-8888-4888-8888-888888888888"
}
```

FE giữ giỏ, làm mới menu/quote, highlight món thiếu; sau khi khách sửa giỏ/chấp nhận giá mới tạo Idempotency-Key mới. Nếu timeout chưa biết kết quả, gửi lại request y nguyên với key cũ, không tạo key mới.

### 5.3 Bếp và phục vụ

```http
POST /api/v1/kitchen/items/99999999-9999-4999-8999-999999999999/start
Authorization: Bearer <kitchen-access-token>
Idempotency-Key: aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa
Content-Type: application/json

{"version":2}
```

Chỉ từ accepted, allergy ack đã hoàn tất nếu cần. 200 trả {items:OrderItem[]} version mới và state preparing; transaction consume reservation. Nếu version cũ → VERSION_CONFLICT (409), details {currentVersion:3}; FE refetch hàng đợi. Không tự đổi trạng thái bằng local optimistic state với thao tác xuất kho.

### 5.4 Checkout

```http
POST /api/v1/sessions/22222222-2222-4222-8222-222222222222/checkout
Authorization: Bearer <guest-access-token>
Idempotency-Key: bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb
Content-Type: application/json

{"method":"cash"}
```

201 Checkout gồm Invoice, PaymentRequest pending, receiptToken. Nếu method transfer, BE trả QR với reference riêng, không có nút FE xác nhận đã chuyển khoản. Cashier nhận qua API danh sách /payments/requests?method=cash&state=pending và sự kiện realtime.

```http
POST /api/v1/payments/requests/cccccccc-cccc-4ccc-8ccc-cccccccccccc/cash-confirm
Authorization: Bearer <cashier-access-token>
Idempotency-Key: dddddddd-dddd-4ddd-8ddd-dddddddddddd
Content-Type: application/json

{"receivedVnd":100000}
```

Với invoice 70.000 đ, BE ghi Payment signedAmountVnd=70000; changeVnd=30000, invoice paid; đóng session, table cleaning. Cashier refetch; khách xem GET payment request bằng receiptToken sau paid. Nếu payment đã được settle bằng request khác → 409 PAYMENT_ALREADY_PAID; FE đọc lại để hiện thành công đúng trạng thái, không thu lại tiền. Nếu cùng Idempotency-Key và payload, trả kết quả lần đầu.

### 5.5 AI hỏi thời gian chờ

```http
POST /api/v1/ai/threads/eeeeeeee-eeee-4eee-8eee-eeeeeeeeeeee/messages
Authorization: Bearer <guest-access-token>
Idempotency-Key: ffffffff-ffff-4fff-8fff-ffffffffffff
Content-Type: application/json

{"message":"Cà phê sữa của tôi còn bao lâu?"}
```

```json
{
  "success":true,
  "data":{
    "messageId":"abababab-abab-4bab-8bab-abababababab",
    "answer":"Món đang được pha, dự kiến còn khoảng 3–5 phút.",
    "itemCards":[],
    "eta":[{
      "itemId":"99999999-9999-4999-8999-999999999999",
      "menuItemId":"55555555-5555-4555-8555-555555555555",
      "lowMinutes":3,"highMinutes":5,
      "asOf":"2026-12-31T03:05:00.000Z",
      "confidence":"medium","source":"kitchen_queue"
    }],
    "actions":[{"type":"request_staff"}],
    "asOf":"2026-12-31T03:05:00.000Z"
  },
  "message":"OK",
  "requestId":"44444444-4444-4444-8444-444444444444"
}
```

Dữ liệu ETA là minh họa, không hứa chính xác. FE hiển thị thời điểm cập nhật và CTA gọi nhân viên; CTA gọi handoff sau xác nhận.

## 6. Realtime, concurrency và xử lý retry

Kênh realtime chỉ có quyền subscribe theo phiên/role/trạm; không mở toàn bộ bảng Supabase cho khách. Tên dưới là namespace nghiệp vụ (không phải public Realtime channel bắt buộc); BE publish sau commit/outbox. Với guest auth khác Supabase, cần BE gateway hoặc cấp quyền subscribe an toàn; polling GET mỗi 3–5 giây khi chưa có realtime, dừng polling khi màn hình ẩn/phiên đóng.

```ts
type DomainEvent = {
  eventId: UUID;
  type: string;
  aggregateId: UUID;
  sessionId: UUID | null;
  version: number | null;
  occurredAt: DateTime;
};
```

| Event type | Nơi nhận (scope) | FE invalidate/refetch |
|---|---|---|
| session.updated | W,C,O và G phiên | tables, session |
| table.updated | W,C,O | tables |
| order.created | G phiên, W và K đúng trạm | orders/current, kitchen/queue |
| order.item.updated | G phiên, W, K đúng trạm | order, queue, ETA |
| service_request.updated | G phiên, W,O | service requests |
| menu.availability.updated | G,S (không có tồn chi tiết) | menu, quote |
| payment.request.updated | G phiên khi còn quyền, C,O | payment requests, invoices |
| invoice.paid | C,O,W theo phạm vi công việc | invoice, tables; G dùng receipt polling |
| inventory.balance.updated | O | balances, menu admin |
| notification.created | S đúng recipient | notifications |
| analytics.run.updated | O | analytics runs |

Event chỉ thông báo thay đổi, không làm nguồn quyết định số tiền hay quyền. FE dedupe eventId, bỏ version cũ, refetch sau reconnect. Outbox worker publish ít nhất một lần; API/handler idempotent. Với checkout, payment và write stock, BE dùng transaction + lock/unique constraint; external network call không giữ transaction lâu. 

Version conflict: 409 VERSION_CONFLICT, details.currentVersion. FE tải dữ liệu mới, nếu vẫn muốn thao tác phải lấy version mới + key mới. Cùng key chỉ hợp lệ khi cùng actor, method/path, payload/fingerprint; mismatch 409 IDEMPOTENCY_CONFLICT; request đang xử lý 409 IDEMPOTENCY_IN_PROGRESS và Retry-After theo BE. Lưu kết quả replay đủ lâu cho retry (đề xuất ít nhất 24h; payment external transaction unique lâu dài theo ledger). Không auto retry 4xx ngoài case refresh/trạng thái chờ rõ ràng. GET có thể retry có backoff, write chỉ retry khi hỗ trợ idempotency, cùng key. 

## 7. Danh mục mã lỗi dùng chung

Đây là danh sách **canonical** cho cả FE và BE. BE định nghĩa enum ErrorCode với giá trị string đúng như cột Code; FE dùng union/enum hoặc map được sinh từ cùng danh mục. Mã ổn định, không dịch sang tiếng Việt. HTTP status không thay thế business code. Message tiếng Việt là gợi ý UI fallback, BE có thể diễn đạt khác nhưng không lộ SQL/stack trace/token. Nếu error không xác định, BE trả INTERNAL_ERROR; FE có fallback an toàn. Các lỗi auth/scope được kiểm tra trước lỗi nghiệp vụ để không tiết lộ dữ liệu.

### 7.1 Lỗi chung

| Code | HTTP | Ý nghĩa | FE xử lý |
|---|---:|---|---|
| VALIDATION_ERROR | 400 | Body/query/path sai DTO; field bắt buộc thiếu, sai kiểu | Highlight details.fields |
| AUTH_REQUIRED | 401 | Thiếu token hoặc token không hợp lệ | Staff login; guest join |
| AUTH_ACCESS_EXPIRED | 401 | Staff access token hết hạn | Refresh một lần; không loop |
| FORBIDDEN | 403 | Role hoặc scope không đúng | Trang không có quyền; không retry |
| RESOURCE_NOT_FOUND | 404 | Không tìm thấy tài nguyên (hoặc ẩn tài nguyên ngoài scope) | Thông báo và quay danh sách |
| STATE_CONFLICT | 409 | Trạng thái hiện tại không cho thao tác | Refetch, cập nhật nút |
| VERSION_CONFLICT | 409 | Version client cũ | Refetch; xem details.currentVersion |
| IDEMPOTENCY_CONFLICT | 409 | Key đã dùng với payload khác | Không tự retry; kiểm tra thao tác |
| IDEMPOTENCY_IN_PROGRESS | 409 | Cùng key đang được xử lý | Chờ Retry-After; retry cùng key |
| RATE_LIMITED | 429 | Vượt giới hạn request | Đợi theo Retry-After; disable tạm |
| INTERNAL_ERROR | 500 | Lỗi bất ngờ phía máy chủ | Thông báo chung, hiển thị requestId |
| SERVICE_UNAVAILABLE | 503 | Dịch vụ không khả dụng tạm thời | Thông báo, retry GET có backoff |

### 7.2 Auth / staff / session / tables

| Code | HTTP | Ý nghĩa | FE xử lý |
|---|---:|---|---|
| AUTH_INVALID_CREDENTIALS | 401 | Email hoặc mật khẩu sai | Báo lỗi đăng nhập chung |
| AUTH_ACCOUNT_INACTIVE | 403 | Tài khoản bị khóa | Logout, liên hệ quản lý |
| AUTH_REFRESH_INVALID | 401 | Refresh token không hợp lệ/hết hạn | Logout, login lại |
| AUTH_RESET_INVALID | 401 | Link/token reset hết hạn/sai | Xin link mới |
| STAFF_EMAIL_EXISTS | 409 | Email đã được dùng | Field email |
| STAFF_LAST_OWNER | 409 | Không thể bỏ quyền hoặc khóa owner cuối | Giữ dữ liệu, giải thích |
| AUTH_QR_INVALID | 401 | QR/join code sai hoặc bị rotate | Quét lại / xin mã mới |
| SESSION_NOT_ACTIVE | 409 | Phiên chưa mở hoặc không còn nhận ghi | Refetch trạng thái, yêu cầu nhân viên |
| SESSION_EXPIRED | 410 | Phiên/guest token đã kết thúc/hết hạn | Quét QR lại hoặc dùng receipt-only token |
| SESSION_UNPAID | 409 | Phiên còn nợ/chưa được giải quyết | Không cho dọn bàn |
| TABLE_CODE_EXISTS | 409 | Mã bàn trùng | Field code |
| TABLE_BUSY | 409 | Bàn đang có phiên hoặc chờ dọn | Làm mới sơ đồ bàn |
| TABLE_INACTIVE | 409 | Bàn ngừng hoạt động | Không mở phiên |

SESSION_NOT_ACTIVE luôn HTTP 409, kể cả join. HTTP 410 dành cho SESSION_EXPIRED.

### 7.3 Menu / Order / Kitchen / Cancellation / Service

| Code | HTTP | Ý nghĩa | FE xử lý |
|---|---:|---|---|
| MENU_NAME_EXISTS | 409 | Tên trùng trong phạm vi quy định | Field name |
| MENU_RECIPE_MISSING | 404 | Chưa khai báo công thức | Hiện form tạo recipe |
| MENU_RECIPE_INVALID | 422 | Công thức/định lượng không hợp lệ | Highlight dòng lỗi |
| MENU_OPTION_INVALID | 422 | Option không thuộc món, min/max sai | Sửa lựa chọn |
| MENU_UNAVAILABLE | 409 | Món đã khóa/ngừng bán | Refetch menu, không submit |
| QUOTE_EXPIRED | 409 | Báo giá đã hết TTL | Quote lại, khách xác nhận |
| ORDER_PRICE_CHANGED | 409 | Giá hiện tại khác quote | Hiện giá mới, xác nhận lại |
| OUT_OF_STOCK | 409 | Nguyên liệu khả dụng không đủ cho giỏ | Highlight items; quote lại |
| ORDER_LIMIT_EXCEEDED | 422 | Số lượng/giới hạn giỏ vượt cấu hình | Giảm số lượng |
| ORDER_ITEM_LOCKED | 409 | Món đã làm, không chỉnh/hủy trực tiếp | Refetch, tạo yêu cầu hỗ trợ |
| ALLERGY_ACK_REQUIRED | 409 | Bếp chưa xác nhận cảnh báo dị ứng | Mở cảnh báo; không start |
| STOCK_RESERVATION_EXPIRED | 409 | Giữ kho đã hết hạn/released | Refetch; xử lý lại theo policy |
| PARTIAL_QUANTITY_UNSUPPORTED | 422 | MVP chưa hỗ trợ tách số lượng từng phần | Chọn cả dòng / yêu cầu quản lý |
| CANCEL_FEE_CHANGED | 409 | Phí hủy thay đổi | Hiển thị phí, xin xác nhận |
| CANCEL_QTY_INVALID | 422 | Số lượng hủy vượt số có thể hủy | Hiện giới hạn, sửa qty |
| CANCEL_ALREADY_DECIDED | 409 | Yêu cầu hủy đã xử lý | Refetch |
| SERVICE_DUPLICATE | 409 | Đã có yêu cầu hỗ trợ tương đương đang mở | Mở trạng thái yêu cầu cũ |
| SERVICE_ALREADY_CLAIMED | 409 | Nhân viên khác nhận yêu cầu | Refetch assignee |

### 7.4 Inventory

| Code | HTTP | Ý nghĩa | FE xử lý |
|---|---:|---|---|
| INV_UNIT_INVALID | 422 | Đơn vị không hợp lệ/thiếu quy đổi | Chọn đơn vị đúng |
| INV_NAME_EXISTS | 409 | Tên nguyên liệu trùng | Field name |
| INV_IN_USE | 409 | Nguyên liệu đang được công thức/hệ thống sử dụng | Không xóa/khóa trái policy; rà tham chiếu |
| INV_QUANTITY_INVALID | 422 | Số lượng nhập/định lượng sai | Sửa dòng phiếu |
| INV_NEGATIVE_STOCK | 409 | Điều chỉnh làm tồn hoặc khả dụng âm | Refetch Balance; sửa số lượng |

### 7.5 Payment / Finance

| Code | HTTP | Ý nghĩa | FE xử lý |
|---|---:|---|---|
| CHECKOUT_ITEMS_PENDING | 409 | Còn món chưa served/cancelled | Hiện danh sách, gọi nhân viên |
| CHECKOUT_EMPTY | 422 | Không có khoản phải thu hợp lệ | Không tạo payment; nhờ nhân viên |
| PAYMENT_REQUEST_ACTIVE | 409 | Đã có yêu cầu thanh toán chờ xử lý | Mở request còn hiệu lực |
| PAYMENT_PROVIDER_UNAVAILABLE | 503 | Adapter tạo QR/xác minh lỗi tạm thời | Giữ tình trạng, retry an toàn/đổi cash nếu void an toàn |
| PAYMENT_WEBHOOK_INVALID | 401 | Chữ ký/provider không hợp lệ | Không hiển thị khách; BE audit |
| PAYMENT_EVENT_CONFLICT | 409 | External transaction ID có payload xung đột | BE review; không settle |
| PAYMENT_AMOUNT_MISMATCH | 409 | Số tiền/reference không khớp | Thu ngân/owner đối soát; không đánh dấu paid |
| PAYMENT_ALREADY_PAID | 409 | Hóa đơn/payment đã tất toán | Refetch; không thu tiền lần nữa |
| PAYMENT_METHOD_INVALID | 422 | Phương thức không đúng với yêu cầu | Chọn lại/void nếu an toàn |
| PAYMENT_VOID_UNSAFE | 409 | Chưa đảm bảo không có giao dịch đang tới | Giữ phiên checkout, đối soát |
| CASH_INSUFFICIENT | 422 | Khách đưa tiền mặt chưa đủ | Highlight receivedVnd |
| CASH_SHIFT_REQUIRED | 409 | Chưa mở ca thu ngân | Mở ca rồi xác nhận |
| CASH_SHIFT_ALREADY_OPEN | 409 | Thu ngân có ca đang mở | Hiện ca hiện hành |
| CASH_SHIFT_NOT_OPEN | 409 | Ca đã đóng / không còn mở | Refetch |
| REPORT_RANGE_INVALID | 422 | Khoảng thời gian/kỳ không hợp lệ | Sửa bộ lọc |
| EXPENSE_INVALID | 422 | Chi phí không hợp lệ | Sửa form |
| EXPORT_TOO_LARGE | 422 | Kỳ/lượng xuất vượt giới hạn | Chia nhỏ khoảng ngày |

Webhook invalid/conflict là mã nội bộ/HTTP mapping mặc định. Provider có thể yêu cầu response đặc thù; adapter phải tuân theo hợp đồng provider, không gửi envelope giả định. Một transaction hợp lệ trùng lặp phải ACK idempotent thành công chứ không trả PAYMENT_EVENT_CONFLICT.

### 7.6 AI / Analytics / System

| Code | HTTP | Ý nghĩa | FE xử lý |
|---|---:|---|---|
| AI_DISABLED | 503 | Trợ lý AI tắt hoặc chưa cấu hình | Ẩn chat; giữ menu/hỗ trợ |
| AI_RATE_LIMIT | 429 | Vượt giới hạn chat theo phiên | Đợi Retry-After/hiện giới hạn |
| AI_UNAVAILABLE | 503 | Model lỗi/timeout hoặc thiếu kết nối | Fallback menu/status/gọi nhân viên |
| AI_THREAD_EXPIRED | 410 | Thread đã hết hạn/xóa | Tạo thread mới nếu phiên còn hiệu lực |
| AI_PREFERENCE_INVALID | 422 | Sở thích/ngân sách/số khách không hợp lệ | Highlight form |
| ANALYTICS_INSUFFICIENT_DATA | 422 | Thiếu dữ liệu để chạy mô hình | Hiện điều kiện tối thiểu, chưa kết luận |
| SETTINGS_KEY_INVALID | 422 | Key không whitelist hoặc giá trị sai | Highlight form |

### 7.7 Lỗi FE local (không trả từ BE)

| Code | HTTP | FE xử lý |
|---|---|---|
| CLIENT_NETWORK_ERROR | none | Thông báo mất kết nối; không xóa giỏ / không coi order thất bại chắc chắn |
| CLIENT_TIMEOUT | none | Timeout; với thao tác I giữ key và kiểm tra lại |
| CLIENT_INVALID_RESPONSE | none | Response không đúng envelope/schema; báo lỗi tương thích, log đã redact |
| CLIENT_UNKNOWN_ERROR | none | Fallback khi không nhận diện; không hiển thị stack/raw HTML |

### 7.8 Details schema cho lỗi cần UI chi tiết

Nếu không có chi tiết an toàn, BE luôn trả details=null. Không gửi nguyên liệu tồn, giá vốn, tài khoản của khách khác.

| Code | details | Loại UI |
|---|---|---|
| VALIDATION_ERROR | {fields:[{field:string,reason:string}]} | Inline error |
| OUT_OF_STOCK | {items:[{menuItemId:UUID,requestedQuantity:number,availableQuantity:number}]} | Giỏ hàng |
| ORDER_PRICE_CHANGED | {items:[{menuItemId:UUID,oldUnitPriceVnd:Vnd,newUnitPriceVnd:Vnd}]} | Xác nhận lại giá |
| VERSION_CONFLICT | {currentVersion:number} | Refetch |
| SERVICE_DUPLICATE | {requestId:UUID} (scope đã kiểm) | Xem yêu cầu hiện hữu |
| PAYMENT_REQUEST_ACTIVE | {paymentRequestId:UUID} | Xem payment hiện hữu |
| CHECKOUT_ITEMS_PENDING | {itemIds:UUID[]} | Hiển thị tiến độ món |
| CASH_INSUFFICIENT | {requiredVnd:Vnd,receivedVnd:Vnd} | Inline tiền mặt |
| CANCEL_FEE_CHANGED | {feeVnd:Vnd} | Xác nhận phí |
| RATE_LIMITED / AI_RATE_LIMIT / IDEMPOTENCY_IN_PROGRESS | {retryAfterSeconds:number} | Disable và đếm chờ; header Retry-After cùng giá trị |

## 8. Mẫu triển khai FE/BE

Các snippet minh họa cách thống nhất hợp đồng, không phải file đã chạy/test trong repo. Thay đường dẫn import, Auth và Swagger theo mã hiện có.

### 8.1 Backend — enum, exception, interceptor/filter

```ts
// restaurantos-be/src/common/errors/error-code.ts (trích mẫu)
export enum ErrorCode {
  VALIDATION_ERROR = "VALIDATION_ERROR",
  AUTH_REQUIRED = "AUTH_REQUIRED",
  FORBIDDEN = "FORBIDDEN",
  VERSION_CONFLICT = "VERSION_CONFLICT",
  OUT_OF_STOCK = "OUT_OF_STOCK",
  PAYMENT_ALREADY_PAID = "PAYMENT_ALREADY_PAID",
  INTERNAL_ERROR = "INTERNAL_ERROR",
  // Bổ sung TẤT CẢ mã BE ở mục 7, không đưa CLIENT_* vào.
}
```

```ts
// Trong service sau khi kiểm tra inventory (trong transaction)
throw new HttpException(
  {
    code: ErrorCode.OUT_OF_STOCK,
    message: "Một số món không còn đủ số lượng",
    details: { items: shortages },
  },
  HttpStatus.CONFLICT,
);
```

- Global ValidationPipe: whitelist + forbidNonWhitelisted + transform (cẩn thận number/boolean query; dùng parser explicit); exceptionFactory chuyển lỗi thành VALIDATION_ERROR với fields.
- Exception filter: lấy HTTP status và code đã whitelist; nếu HttpException từ guard không có code, map status theo lỗi chung. Không map exception bất ngờ thành business error tùy ý; PostgreSQL unique/constraint map theo ngữ cảnh, còn lại 500 INTERNAL_ERROR. Không trả raw error message SQL, key, stack, token.
- Response interceptor chỉ bọc response JSON thông thường thành ApiSuccess<T>, giữ HTTP status và requestId; bypass webhook/raw export; error filter bọc lỗi đúng ApiError.
- Guard xác thực token và role, policy quyền tài nguyên tại service; khóa/verify lại state trong transaction. Thời gian UTC, DTO map fields camelCase. 
- Swagger/OpenAPI: biểu diễn envelope, security scheme, từng error response, header Idempotency-Key; export openapi.json và snapshot diff ở CI khi BE có controller. Đừng đặt secret trong example.

### 8.2 Frontend — API client (mẫu transport)

```ts
type ApiErrorBody = {
  success: false;
  statusCode: number;
  code: string;
  message: string;
  details: Record<string, unknown> | null;
  requestId: string;
};
class ApiClientError extends Error {
  constructor(
    public code: string,
    message: string,
    public status?: number,
    public details?: Record<string, unknown> | null,
    public requestId?: string,
  ) {
    super(message);
    this.name = "ApiClientError";
  }
}

export async function api<T>(
  path: string,
  init: RequestInit = {},
  accessToken?: string,
): Promise<T> {
  const base = process.env.NEXT_PUBLIC_API_BASE_URL;
  if (!base) throw new ApiClientError("CLIENT_UNKNOWN_ERROR", "Thiếu API base URL");
  const headers = new Headers(init.headers);
  headers.set("Accept", "application/json");
  if (init.body && typeof init.body === "string") {
    headers.set("Content-Type", "application/json");
  }
  if (accessToken) headers.set("Authorization", "Bearer " + accessToken);
  let response: Response;
  try {
    response = await fetch(base.replace(/\/$/, "") + path, {
      ...init, headers, credentials: "include", cache: "no-store",
    });
  } catch {
    throw new ApiClientError(
      init.signal?.aborted ? "CLIENT_TIMEOUT" : "CLIENT_NETWORK_ERROR",
      "Không kết nối được hệ thống",
    );
  }
  const requestId = response.headers.get("X-Request-Id") ?? undefined;
  let body: unknown;
  try { body = await response.json(); }
  catch { throw new ApiClientError("CLIENT_INVALID_RESPONSE", "Phản hồi không hợp lệ", response.status, null, requestId); }

  if (typeof body !== "object" || body === null || !("success" in body)) {
    throw new ApiClientError("CLIENT_INVALID_RESPONSE", "Phản hồi không hợp lệ", response.status, null, requestId);
  }
  if (response.ok && body.success === true && "data" in body) {
    return body.data as T; // production kiểm schema runtime bằng type guard/schema validator
  }
  if (!response.ok && body.success === false && "code" in body && "message" in body &&
      typeof body.code === "string" && typeof body.message === "string") {
    const err = body as ApiErrorBody;
    throw new ApiClientError(err.code, err.message, response.status, err.details, err.requestId ?? requestId);
  }
  throw new ApiClientError("CLIENT_INVALID_RESPONSE", "Phản hồi không hợp lệ", response.status, null, requestId);
}
```

Wrapper refresh single-flight tách khỏi hàm transport; chỉ gọi lại khi AUTH_ACCESS_EXPIRED đối với staff, tối đa 1 lần, giữ header Idempotency-Key/body cũ. Dùng AbortController cho timeout (snippet chỉ phân biệt tín hiệu abort); export dùng client riêng đọc blob. FE dùng query cache theo session/role, xóa cache private khi logout/join phiên khác.

```ts
// restaurantos-fe/src/lib/api/error-codes.ts (trích mẫu)
const UI_MESSAGES: Record<string, string> = {
  OUT_OF_STOCK: "Một số món đã hết. Vui lòng kiểm tra giỏ hàng.",
  ORDER_PRICE_CHANGED: "Giá món đã thay đổi. Vui lòng xác nhận lại.",
  PAYMENT_ALREADY_PAID: "Hóa đơn có thể đã được thanh toán. Đang kiểm tra lại.",
  VERSION_CONFLICT: "Dữ liệu đã thay đổi. Vui lòng thử lại sau khi tải mới.",
  AI_UNAVAILABLE: "Trợ lý AI đang bận. Bạn vẫn có thể gọi nhân viên.",
};
function safeMessage(code: string) {
  return UI_MESSAGES[code] ?? "Không thể thực hiện thao tác. Vui lòng thử lại.";
}
```

Không chỉ toast mọi lỗi: VALIDATION_ERROR inline field; OUT_OF_STOCK sửa giỏ; SESSION_EXPIRED reset guest; PAYMENT_ALREADY_PAID refetch, AI_UNAVAILABLE fallback, FORBIDDEN quyền; INTERNAL_ERROR hiển thị requestId hỗ trợ.

## 9. Checklist nghiệm thu tích hợp

| Test | Request / tình huống | Kết quả BE | Kết quả FE |
|---|---|---|---|
| CT-01 | POST login sai password | 401 AUTH_INVALID_CREDENTIALS | Login báo lỗi, không lưu token |
| CT-02 | Access token hết hạn | 401 AUTH_ACCESS_EXPIRED; refresh xác thực | Refresh 1 lần, không vòng lặp |
| CT-03 | Guest truy vấn order/thread bàn khác | 403 FORBIDDEN hoặc 404 RESOURCE_NOT_FOUND (chọn theo policy) | Không lộ dữ liệu |
| CT-04 | qty=0 hoặc field thừa | 400 VALIDATION_ERROR | Highlight fields |
| CT-05 | Hai bàn tranh suất cuối | Một 201, một 409 OUT_OF_STOCK; không âm kho | Một order thành công, bên kia sửa giỏ |
| CT-06 | Retry POST /orders cùng key | Trả order ban đầu, không tạo mới | Không nhân đôi giỏ/order |
| CT-07 | Cùng key, payload khác | 409 IDEMPOTENCY_CONFLICT | Không retry tự động |
| CT-08 | Bếp start với version cũ/thiếu allergy ack | 409 VERSION_CONFLICT / ALLERGY_ACK_REQUIRED | Refetch / mở cảnh báo |
| CT-09 | Start đồng thời cancel | Một chuyển trạng thái hợp lệ; không double consume/release | Cập nhật từ server |
| CT-10 | Hai waiter claim cùng request | Một thành công; bên kia 409 SERVICE_ALREADY_CLAIMED hoặc VERSION_CONFLICT | Render assignee đúng |
| CT-11 | Cash xác nhận khi receivedVnd thiếu | 422 CASH_INSUFFICIENT | Không hiển thị paid |
| CT-12 | Webhook giả/sai amount/duplicate | Reject hoặc review; duplicate valid ACK, chỉ một ledger payment | Chờ till server verified |
| CT-13 | Cash và transfer tranh settlement (đối soát late) | Chỉ một paid; giao dịch khác review | Refetch, không thu lại |
| CT-14 | Paid nhưng bàn chưa dọn | Bàn cleaning; không mở phiên mới | Chờ nhân viên dọn |
| CT-15 | AI hỏi món hết/ETA không biết | Không bịa món hoặc ETA; null nếu thiếu | Hiện không rõ, gọi nhân viên |
| CT-16 | Model timeout | 503 AI_UNAVAILABLE | Menu/status vẫn dùng |
| CT-17 | Mất mạng khi gửi order/payment | Replay key trả kết quả đã commit hoặc xử lý lại đúng một lần | Không tự tạo key mới |
| CT-18 | Export CSV / lỗi export | 200 file hoặc lỗi JSON contract | Tải file hoặc đọc lỗi |
| CT-19 | Receipt token sau khi paid | GET invoice/payment đúng scope; POST order bị từ chối | Hiển thị kết quả thanh toán |
| CT-20 | Owner xem báo cáo fixed fixture | Doanh thu, COGS, lợi nhuận đúng kỳ | Giá trị hiển thị khớp BE |

**Definition of done khi ghép API:** Controller chạy được; test DTO, role/scope và status/error; Swagger schema khớp contract; FE gọi được bằng đúng request; loading/empty/success/error UI; test retry/reconnect với nghiệp vụ quan trọng; không có secret/token trong log; cả hai repo có cùng version tài liệu. BA/Dev xác nhận lại phần cần chốt ở mục 10.

## 10. Các quyết định cần chốt trước khi đóng băng v1

1. Đối chiếu migrations thực tế: profiles full_name/phone/status, staff_roles, enums, version, request_key, unique, session token hash, payment expiry và receipt token. Quote snapshot/TTL, version service/request/payment cần cơ chế lưu riêng nếu DB chưa có.
2. Staff invite/reset flow với Supabase Auth, refresh cookie và CSRF, domain FE/BE, quyền K theo station. Cấu hình TLS đúng cert; không tắt xác minh.
3. Cổng thanh toán provider, callback signature/ACK, QR expiry, policy late/mismatch; chọn adapter test. Receipt-only TTL và nơi lưu receipt token. Chưa có endpoint refund full/partial.
4. Quy định owner/cashier/waiter quyền đối soát, hủy, phí hủy, bỏ bàn, checkout nếu chưa giao món, hóa đơn 0 đồng, TTL giữ kho, giới hạn order/request; chốt trước khi code. Hạn chế partial trong MVP nếu chưa có tách item.
5. Cơ chế realtime (Supabase private channels/gateway) và session subscription; upload ảnh Storage, model AI, limits, retention; không bỏ qua fallback.
6. P1/P2: schema cụ thể theo mô hình analytics, OCR đọc hóa đơn, bán thành phẩm, dự báo, hoàn tiền; không coi các shape mở đã đủ cho production. 
7. Chưa xác minh code/controller/DTO thực tế của hai repo. File này là đề xuất thống nhất, dùng để đối chiếu và cập nhật khi review. 

