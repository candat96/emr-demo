// ============================================================
// Inventory Management — Full Type Definitions
// Module 08: Ton kho
// ============================================================

// --- Enums & Literals ---

export type StockLevel = 'in_stock' | 'low_stock' | 'out_of_stock' | 'over_stock';

export type ExpiryStatus = 'normal' | 'expiring_soon' | 'expired';

export type ItemCategory = 'medicine' | 'medical_supply';

export type MedicineGroup =
  | 'analgesic'
  | 'antibiotic'
  | 'cardiovascular'
  | 'gastrointestinal'
  | 'respiratory'
  | 'dermatology'
  | 'vitamin'
  | 'infusion'
  | 'other';

export type SupplyGroup =
  | 'injection'
  | 'wound_care'
  | 'protective'
  | 'diagnostic'
  | 'infusion_set'
  | 'other';

export type UnitOfMeasure =
  | 'vien'
  | 'hop'
  | 'chai'
  | 'cai'
  | 'cuon'
  | 'goi'
  | 'ong'
  | 'lo'
  | 'bich'
  | 'doi'
  | 'bo'
  | 'tui';

export type GoodsReceiptStatus = 'draft' | 'pending' | 'approved' | 'rejected' | 'cancelled';

export type GoodsIssueStatus = 'draft' | 'pending' | 'approved' | 'issued' | 'cancelled';

export type GoodsIssueType =
  | 'patient_dispensing'
  | 'department_internal'
  | 'return_supplier'
  | 'disposal'
  | 'other';

export type StockTransferStatus =
  | 'draft'
  | 'pending'
  | 'approved'
  | 'in_transit'
  | 'received'
  | 'cancelled';

export type StockTakeStatus =
  | 'not_started'
  | 'in_progress'
  | 'completed'
  | 'approved'
  | 'adjusted';

export type VarianceStatus = 'match' | 'surplus' | 'deficit';

export type PurchaseOrderStatus =
  | 'draft'
  | 'submitted'
  | 'approved'
  | 'sent_to_supplier'
  | 'partially_received'
  | 'fully_received'
  | 'cancelled';

export type SupplierStatus = 'active' | 'suspended' | 'terminated';

export type WarehouseType = 'main' | 'pharmacy' | 'department' | 'emergency';

export type MovementType = 'receipt' | 'issue' | 'transfer' | 'adjustment_up' | 'adjustment_down' | 'disposal';

// --- Core Entities ---

export interface Warehouse {
  id: string;
  code: string;
  name: string;
  type: WarehouseType;
  location: string;
  manager: string;
  status: 'active' | 'inactive';
}

export interface StorageLocation {
  id: string;
  warehouseId: string;
  code: string;
  name: string;
  description: string;
}

export interface Supplier {
  id: string;
  code: string;
  name: string;
  taxCode: string;
  address: string;
  contactPerson: string;
  phone: string;
  email: string;
  bankAccount: string;
  bankName: string;
  status: SupplierStatus;
  contractNumber: string;
  contractExpiry: string;
  totalOrders: number;
  rating: number;
  createdAt: string;
}

export interface BatchLot {
  id: string;
  stockItemId: string;
  lotNumber: string;
  manufacturingDate: string;
  expiryDate: string;
  quantity: number;
  warehouseId: string;
  warehouseName: string;
  expiryStatus: ExpiryStatus;
  daysUntilExpiry: number;
}

export interface StockItem {
  id: string;
  code: string;
  name: string;
  genericName: string;
  brandName: string;
  category: ItemCategory;
  group: MedicineGroup | SupplyGroup;
  groupLabel: string;
  unit: UnitOfMeasure;
  unitLabel: string;
  barcode: string;
  manufacturer: string;
  atcCode: string;
  bhxhCode: string;
  currentStock: number;
  reorderPoint: number;
  safetyStock: number;
  maxStock: number;
  stockLevel: StockLevel;
  stockValue: number;
  unitPrice: number;
  batchCount: number;
  nearestExpiryDate: string;
  expiryStatus: ExpiryStatus;
  warehouseId: string;
  warehouseName: string;
  batches: BatchLot[];
}

// --- Goods Receipt ---

export interface GoodsReceiptItem {
  id: string;
  stockItemId: string;
  stockItemName: string;
  stockItemCode: string;
  unit: string;
  lotNumber: string;
  manufacturingDate: string;
  expiryDate: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  expiryStatus: ExpiryStatus;
}

export interface GoodsReceipt {
  id: string;
  code: string;
  receiptDate: string;
  warehouseId: string;
  warehouseName: string;
  supplierId: string;
  supplierName: string;
  invoiceNumber: string;
  purchaseOrderCode: string;
  status: GoodsReceiptStatus;
  items: GoodsReceiptItem[];
  totalItems: number;
  totalAmount: number;
  createdBy: string;
  createdAt: string;
  approvedBy: string;
  approvedAt: string;
  notes: string;
}

// --- Goods Issue ---

export interface GoodsIssueItem {
  id: string;
  stockItemId: string;
  stockItemName: string;
  stockItemCode: string;
  unit: string;
  lotNumber: string;
  expiryDate: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export interface GoodsIssue {
  id: string;
  code: string;
  issueDate: string;
  issueType: GoodsIssueType;
  sourceWarehouseId: string;
  sourceWarehouseName: string;
  destinationDepartment: string;
  status: GoodsIssueStatus;
  items: GoodsIssueItem[];
  totalItems: number;
  totalAmount: number;
  createdBy: string;
  createdAt: string;
  approvedBy: string;
  approvedAt: string;
  notes: string;
}

// --- Stock Transfer ---

export interface StockTransferItem {
  id: string;
  stockItemId: string;
  stockItemName: string;
  stockItemCode: string;
  unit: string;
  lotNumber: string;
  expiryDate: string;
  quantity: number;
}

export interface StockTransfer {
  id: string;
  code: string;
  transferDate: string;
  sourceWarehouseId: string;
  sourceWarehouseName: string;
  destinationWarehouseId: string;
  destinationWarehouseName: string;
  status: StockTransferStatus;
  items: StockTransferItem[];
  totalItems: number;
  createdBy: string;
  createdAt: string;
  approvedBy: string;
  reason: string;
}

// --- Stock Take ---

export interface StockTakeItem {
  id: string;
  stockItemId: string;
  stockItemName: string;
  stockItemCode: string;
  unit: string;
  lotNumber: string;
  systemQuantity: number;
  actualQuantity: number;
  variance: number;
  variancePercentage: number;
  varianceStatus: VarianceStatus;
  varianceValue: number;
  notes: string;
}

export interface StockTake {
  id: string;
  code: string;
  warehouseId: string;
  warehouseName: string;
  startDate: string;
  endDate: string;
  status: StockTakeStatus;
  items: StockTakeItem[];
  totalItems: number;
  matchCount: number;
  surplusCount: number;
  deficitCount: number;
  totalVarianceValue: number;
  createdBy: string;
  approvedBy: string;
}

// --- Purchase Order ---

export interface PurchaseOrderItem {
  id: string;
  stockItemId: string;
  stockItemName: string;
  stockItemCode: string;
  unit: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  receivedQuantity: number;
}

export interface PurchaseOrder {
  id: string;
  code: string;
  orderDate: string;
  expectedDeliveryDate: string;
  supplierId: string;
  supplierName: string;
  warehouseId: string;
  warehouseName: string;
  status: PurchaseOrderStatus;
  items: PurchaseOrderItem[];
  totalItems: number;
  totalAmount: number;
  createdBy: string;
  approvedBy: string;
  notes: string;
}

// --- Transaction History ---

export interface StockTransaction {
  id: string;
  timestamp: string;
  movementType: MovementType;
  documentCode: string;
  stockItemName: string;
  stockItemCode: string;
  quantity: number;
  warehouseName: string;
  performedBy: string;
}
