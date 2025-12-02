# FundMatrix

FundMatrix là một giao diện web3 cho phép khởi tạo, quản lý và hỗ trợ các chiến dịch gọi vốn (campaigns) sử dụng smart contracts. Dự án kết hợp trải nghiệm người dùng hiện đại (Next.js + Tailwind) với tương tác on-chain qua ThirdWeb / Ethers.js và một vài API backend cho dữ liệu không on-chain.

## Tính năng chính

- Tích hợp Web3 và tương tác với blockchain
- Giao diện người dùng hiện đại với Tailwind CSS
- Xác thực và quản lý ví điện tử
- Quản lý giao dịch và tài sản kỹ thuật số
- Tích hợp với ThirdWeb SDK

## Công nghệ sử dụng

- **Frontend Framework**: Next.js 14
- **Ngôn ngữ**: TypeScript
- **Styling**: Tailwind CSS
- **Web3 Integration**: 
  - ThirdWeb SDK
  - Ethers.js
  - Ethereum Cryptography
- **State Management**: React Query
- **Form Handling**: React Hook Form với Zod validation
- **UI Components**: 
  - Radix UI
  - Framer Motion
  - Lucide React Icons
- **Database**: Prisma ORM

## Yêu cầu hệ thống

- Node.js (phiên bản LTS mới nhất)
- npm hoặc yarn
- MetaMask hoặc ví Web3 tương thích

## Tổng quan

- Frontend: Next.js (App Router) + TypeScript
- Styling: Tailwind CSS
- Web3: ThirdWeb SDK, Ethers.js
- Smart contracts: Hardhat (thư mục `web3/`)
- Database/API: Prisma + MongoDB (API routes under `src/app/api`)

Mục tiêu chính: cho phép người dùng tạo campaign, quyên góp, theo dõi tiến độ và tương tác với cộng đồng.

## Tính năng chính

- Tạo / xem campaign, donate trực tiếp (on-chain)
- Danh sách campaign, trang chi tiết campaign
- Widget token / donation info (FMXT) hiển thị địa chỉ explorer
- Comments & discussions (backend persistence via API)
- Quản lý donate, profit-sharing, và các utilities liên quan đến campaign

## Yêu cầu môi trường

- Node.js 18+ (LTS recommended)
- npm hoặc yarn
- Git
- Một node/gateway RPC nếu kết nối tới testnet/mainnet (INFURA/ALCHEMY hoặc public RPC)

## Biến môi trường cần thiết

Tạo file `.env.local` ở gốc dự án và thêm (ít nhất) các biến sau:

- `NEXT_PUBLIC_CONTRACT_ADDRESS` — địa chỉ contract CrowdFunding (ví dụ: `0x...`)
- `THIRDWEB_API_KEY` — (tuỳ nếu bạn dùng tính năng thirdweb server-side)
- `INFURA_API_KEY` / `ALCHEMY_API_KEY` — (tuỳ lựa chọn, để kết nối RPC nhanh hơn)

## Cài đặt & chạy local (Windows / PowerShell)

1. Cài dependencies

```powershell
npm install
```

2. Chạy dev server

```powershell
npm run dev
```

3. Xây dựng production

```powershell
npm run build
npm run start
```

## API routes

- `POST /api/comments` — thêm comment (sử dụng MongoDB). Body: `{ projectId, content, userId }`.
- `GET /api/comments?projectId=...` — lấy comment theo project.
- `GET /api/projects/:id` — trả về project cùng comments (sử dụng Prisma in repo).

## Smart Contracts

Smart contracts và artifacts nằm trong thư mục `web3/`:

- `web3/contracts/` — nguồn Solidity
- `web3/artifacts/` — build artifacts
- `web3/hardhat.config.js` — cấu hình Hardhat

Deploy hoặc chạy local chain:

```powershell
cd web3
npm install
npx hardhat node        # dev network
npx hardhat run --network localhost scripts/deploy.js
```

## Đóng góp

1. Fork repository
2. Tạo branch: `git checkout -b feature/some-improvement`
3. Commit & push
4. Tạo Pull Request

Vui lòng viết tests hoặc kiểm tra thủ công các tính năng quan trọng trước khi PR.

## Liên hệ & Ghi chú

- Thư mục chính: `src/`
- Frontend pages (App Router) nằm dưới `src/app`
- Component chính: `src/app/components`
- Hooks web3: `src/app/hooks/useCrowdfunding.ts`
