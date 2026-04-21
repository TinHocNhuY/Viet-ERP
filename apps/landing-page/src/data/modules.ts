/**
 * Tin Học Như Ý ERP — Danh sách Modules
 * =======================================
 * 16 Modules chia thành 4 nhóm chính
 */

import {
  Calculator,
  Users,
  Factory,
  ShoppingCart,
  Tag,
  Package,
  BarChart3,
  ClipboardList,
  FileSpreadsheet,
  Briefcase,
  Truck,
  BookOpen,
  Brain,
  Users2,
  Building2,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export interface Module {
  id: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  color: string;
  icon: LucideIcon;
  port: number;
  features: string[];
  category: ModuleCategory;
}

export type ModuleCategory = "core" | "commerce" | "operations" | "intelligence";

export interface CategoryInfo {
  id: ModuleCategory;
  name: string;
  fullName: string;
  tagline: string;
  description: string;
  color: string;
}

export const categories: Record<ModuleCategory, CategoryInfo> = {
  core: {
    id: "core",
    name: "Core",
    fullName: "Core Enterprise",
    tagline: "Quản trị Doanh nghiệp",
    description: "Các module nền tảng: Kế toán VAS TT200, Nhân sự BHXH, CRM đa kênh",
    color: "#DC1F26",
  },
  commerce: {
    id: "commerce",
    name: "Commerce",
    fullName: "Thương mại & Bán hàng",
    tagline: "Thương mại Điện tử",
    description: "TMĐT đa kênh, quản lý mua hàng và khuyến mãi thương mại",
    color: "#1B4D8A",
  },
  operations: {
    id: "operations",
    name: "Operations",
    fullName: "Sản xuất & Vận hành",
    tagline: "Sản xuất & Dự án",
    description: "MRP sản xuất, quản lý dự án Kanban/Gantt và chuỗi cung ứng",
    color: "#8b5cf6",
  },
  intelligence: {
    id: "intelligence",
    name: "Intelligence",
    fullName: "AI & Phân tích",
    tagline: "Trợ lý AI Thông minh",
    description: "AI Copilot, phân tích Excel tự động và dự báo thông minh",
    color: "#f59e0b",
  },
};

export const modules: Module[] = [
  // ═══ CORE ENTERPRISE ═══
  {
    id: "accounting",
    name: "Kế toán Như Ý",
    shortName: "Kế Toán",
    tagline: "Kế toán tuân thủ VAS TT200",
    description: "Hệ thống kế toán đầy đủ: sổ cái, công nợ AP/AR, thuế GTGT/TNCN/TNDN, hoá đơn điện tử NĐ123, báo cáo tài chính tự động theo TT200. Tích hợp VietQR và 20+ ngân hàng Việt Nam.",
    color: "#DC1F26",
    icon: Calculator,
    port: 3007,
    features: ["VAS TT200", "HĐĐT NĐ123", "VAT/PIT/CIT", "Bank Reconciliation", "VietQR", "Báo cáo tự động"],
    category: "core",
  },
  {
    id: "hrm",
    name: "Nhân sự Như Ý",
    shortName: "Nhân Sự",
    tagline: "Quản trị Nhân sự toàn diện",
    description: "Quản lý nhân sự end-to-end: chấm công khuôn mặt, tính lương tự động BHXH/BHYT/BHTN, tuyển dụng ATS, đào tạo, KPI/OKR. Bảo mật dữ liệu theo nghị định 13/2023.",
    color: "#DC1F26",
    icon: Users,
    port: 3001,
    features: ["BHXH/BHYT/BHTN", "Payroll tự động", "Face Check-in", "ATS Kanban", "KPI/OKR", "Đào tạo E-learning"],
    category: "core",
  },
  {
    id: "crm",
    name: "CRM Như Ý",
    shortName: "CRM",
    tagline: "Quản lý Khách hàng 360°",
    description: "CRM đa kênh: quản lý lead, pipeline bán hàng Kanban, chăm sóc sau bán, tích hợp Zalo OA/Facebook, SMS/Email Marketing, báo giá & hợp đồng điện tử.",
    color: "#DC1F26",
    icon: Users2,
    port: 3018,
    features: ["Customer 360°", "Pipeline Kanban", "Zalo/FB", "Email/SMS Marketing", "Báo giá điện tử", "Support Portal"],
    category: "core",
  },

  // ═══ COMMERCE & TRADE ═══
  {
    id: "ecommerce",
    name: "TMĐT Như Ý",
    shortName: "Thương Mại Điện Tử",
    tagline: "Bán hàng đa kênh",
    description: "Nền tảng TMĐT đa kênh: quản lý sản phẩm, đơn hàng, tồn kho, thanh toán VNPay/MoMo/ZaloPay, vận chuyển GHN/GHTK/Viettel Post. Kết nối Shopee, Lazada, TikTok Shop.",
    color: "#1B4D8A",
    icon: ShoppingCart,
    port: 3008,
    features: ["Multi-channel", "VNPay/MoMo/ZaloPay", "GHN/GHTK Shipping", "Shopee/Lazada/TikTok", "Inventory Sync", "Real-time Analytics"],
    category: "commerce",
  },
  {
    id: "otb",
    name: "Mua hàng Như Ý",
    shortName: "Mua Hàng",
    tagline: "Open-To-Buy & Quản lý Mua hàng",
    description: "Quản lý ngân sách và kế hoạch mua hàng: dự báo nhu cầu AI, tối ưu tồn kho, margin planning cho Retail/FMCG. Phê duyệt đa cấp và cổng nhà cung cấp.",
    color: "#1B4D8A",
    icon: Package,
    port: 3009,
    features: ["AI Demand Forecast", "Inventory Optimization", "Margin Planning", "Supplier Portal", "Multi-level Approval"],
    category: "commerce",
  },
  {
    id: "tpm",
    name: "Khuyến mãi Như Ý",
    shortName: "Khuyến Mãi",
    tagline: "Trade Promotion Management",
    description: "Quản lý khuyến mãi thương mại: lập kế hoạch, phê duyệt ngân sách, đối soát claim, phân tích ROI. Lịch khuyến mãi trực quan và báo cáo hiệu quả chiến dịch.",
    color: "#1B4D8A",
    icon: Tag,
    port: 3010,
    features: ["Promotion Calendar", "Claim Settlement", "Budget Control", "ROI Analytics", "BI Dashboard"],
    category: "commerce",
  },

  // ═══ OPERATIONS & MANUFACTURING ═══
  {
    id: "mrp",
    name: "Sản xuất Như Ý",
    shortName: "Sản Xuất",
    tagline: "Hoạch định & Điều hành Sản xuất",
    description: "MRP/MES toàn diện: quản lý BOM, lệnh sản xuất, kiểm soát chất lượng NCR/CAPA, theo dõi OEE, tích hợp IoT. AI tự động lên lịch sản xuất tối ưu năng suất.",
    color: "#8b5cf6",
    icon: Factory,
    port: 3005,
    features: ["BOM Management", "Work Orders", "Quality NCR/CAPA", "OEE Tracking", "IoT Integration", "AI Scheduling"],
    category: "operations",
  },
  {
    id: "pm",
    name: "Dự án Như Ý",
    shortName: "Quản Lý Dự Án",
    tagline: "Quản lý Dự án chuyên nghiệp",
    description: "Project Management hiện đại: Kanban board, Gantt chart, sprint planning Agile, phân bổ nguồn lực, timesheet và báo cáo tiến độ. Tích hợp với HRM và Kế toán.",
    color: "#8b5cf6",
    icon: ClipboardList,
    port: 5173,
    features: ["Kanban Board", "Gantt Chart", "Sprint Agile", "Resource Planning", "Timesheet", "Budget Tracking"],
    category: "operations",
  },

  // ═══ AI & INTELLIGENCE ═══
  {
    id: "excel-ai",
    name: "ExcelAI Như Ý",
    shortName: "Excel AI",
    tagline: "Phân tích dữ liệu bằng AI",
    description: "Upload Excel/CSV, AI tự động phân tích, tạo biểu đồ, pivot table và insights kinh doanh. 90+ hàm Excel, tương thích Google Sheets. Xuất báo cáo PDF/Word.",
    color: "#f59e0b",
    icon: FileSpreadsheet,
    port: 5174,
    features: ["AI Analysis", "Auto Charts", "Pivot Tables", "90+ Functions", "PDF/Word Export", "Google Sheets Sync"],
    category: "intelligence",
  },
  {
    id: "hrm-ai",
    name: "HRM AI Như Ý",
    shortName: "HRM AI",
    tagline: "Nhân sự tích hợp Trí tuệ nhân tạo",
    description: "AI-powered HRM: tự động sàng lọc CV bằng Claude AI, dự đoán tỷ lệ nghỉ việc, chatbot HR 24/7, phân tích lực lượng lao động và đề xuất đào tạo cá nhân hóa.",
    color: "#f59e0b",
    icon: Brain,
    port: 3002,
    features: ["CV Screening AI", "Turnover Prediction", "HR Chatbot 24/7", "Workforce Analytics", "Training AI", "Claude Integration"],
    category: "intelligence",
  },
];

export const getModulesByCategory = (cat: ModuleCategory): Module[] => {
  return modules.filter((m) => m.category === cat);
};

export const getModuleById = (id: string): Module | undefined => {
  return modules.find((m) => m.id === id);
};

export const coreModules = getModulesByCategory("core");
export const commerceModules = getModulesByCategory("commerce");
export const operationsModules = getModulesByCategory("operations");
export const intelligenceModules = getModulesByCategory("intelligence");
