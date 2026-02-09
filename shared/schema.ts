import { z } from "zod";

// Vehicle schema
export const vehicleSchema = z.object({
  id: z.string(),
  name: z.string(),
  brand: z.string(),
  category: z.string(),
  price: z.number(),
  description: z.string(),
  images: z.array(z.string()),
  externalUrl: z.string().optional(),
  specifications: z.object({
    topSpeed: z.string(),
    range: z.string(),
    seatingCapacity: z.number(),
    batteryType: z.string(),
    chargingTime: z.string(),
    payload: z.string(),
  }),
  features: z.array(z.string()),
  inStock: z.boolean(),
  isNew: z.boolean(),
});

export type Vehicle = z.infer<typeof vehicleSchema>;

// Insert schemas
export const insertVehicleSchema = vehicleSchema.omit({
  id: true,
});

export type InsertVehicle = z.infer<typeof insertVehicleSchema>;

// Contact form schema
export const contactFormSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number is required"),
  interest: z.enum(["sales", "service", "parts", "general"]),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type ContactForm = z.infer<typeof contactFormSchema>;

// Golf Cart schema for inventory
export const golfCartSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  price: z.number(),
  category: z.enum(["new", "used", "custom"]),
  imageUrl: z.string(),
  brand: z.string(),
  model: z.string(),
  year: z.number().optional(),
  featured: z.boolean().default(false),
});

export type GolfCart = z.infer<typeof golfCartSchema>;

// ============================================
// DMS (Tigon) Live Inventory Schemas
// ============================================

export const CartTypeSchema = z.object({
  make: z.string().optional().nullable(),
  model: z.string().optional().nullable(),
  year: z.string().optional().nullable(),
});

export const CartAttributesSchema = z.object({
  cartColor: z.string().optional().nullable(),
  seatColor: z.string().optional().nullable(),
  driveTrain: z.string().optional().nullable(),
  tireRimSize: z.string().optional().nullable(),
  tireType: z.string().optional().nullable(),
  hasSoundSystem: z.boolean().optional().nullable(),
  isLifted: z.boolean().optional().nullable(),
  hasHitch: z.boolean().optional().nullable(),
  hasExtendedTop: z.boolean().optional().nullable(),
  passengers: z.string().optional().nullable(),
});

export const BatterySchema = z.object({
  year: z.string().optional().nullable(),
  brand: z.string().optional().nullable(),
  type: z.string().optional().nullable(),
  serialNo: z.string().optional().nullable(),
  ampHours: z.string().optional().nullable(),
  batteryVoltage: z.string().optional().nullable(),
  packVoltage: z.string().optional().nullable(),
  warrantyLength: z.string().optional().nullable(),
  isDC: z.boolean().optional().nullable(),
});

export const EngineSchema = z.object({
  make: z.string().optional().nullable(),
  horsepower: z.string().optional().nullable(),
  stroke: z.string().optional().nullable(),
});

export const CartLocationSchema = z.object({
  locationId: z.string().optional().nullable(),
  locationDescription: z.string().optional().nullable(),
  latestStoreId: z.string().optional().nullable(),
});

export const TitleSchema = z.object({
  isStreetLegal: z.boolean().optional().nullable(),
  isTitleInPossession: z.boolean().optional().nullable(),
  storeID: z.string().optional().nullable(),
});

export const DmsCartSchema = z.object({
  _id: z.string(),
  cartType: CartTypeSchema.optional().nullable(),
  retailPrice: z.number().optional().nullable(),
  isElectric: z.boolean().optional().nullable(),
  isUsed: z.boolean().optional().nullable(),
  cartAttributes: CartAttributesSchema.optional().nullable(),
  battery: BatterySchema.optional().nullable(),
  engine: EngineSchema.optional().nullable(),
  cartLocation: CartLocationSchema.optional().nullable(),
  serialNo: z.string().optional().nullable(),
  vinNo: z.string().optional().nullable(),
  title: TitleSchema.optional().nullable(),
  warrantyLength: z.string().optional().nullable(),
  odometer: z.any().optional().nullable(),
  hour: z.any().optional().nullable(),
  imageUrls: z.array(z.string()).optional().nullable(),
  internalCartImageUrls: z.array(z.string()).optional().nullable(),
  status: z.string().optional().nullable(),
});

export const DmsStoreSchema = z.object({
  _id: z.string(),
  storeId: z.string(),
  name: z.string(),
  address: z.object({
    address1: z.string().optional(),
    address2: z.string().optional(),
    city: z.string().optional(),
    state: z.string().optional(),
    postalCode: z.string().optional(),
    country: z.string().optional(),
  }),
});

export const DmsCartsResponseSchema = z.object({
  carts: z.array(DmsCartSchema),
  totalCarts: z.number(),
});

export const DmsCartModelSchema = z.object({
  _id: z.string(),
  label: z.string(),
  makeKey: z.string(),
  recordOrder: z.number().optional(),
  key: z.string().optional(),
});

export const DmsCartColorSchema = z.object({
  color: z.string(),
});

export type DmsCart = z.infer<typeof DmsCartSchema>;
export type DmsStore = z.infer<typeof DmsStoreSchema>;
export type DmsCartsResponse = z.infer<typeof DmsCartsResponseSchema>;
export type DmsCartModel = z.infer<typeof DmsCartModelSchema>;
export type DmsCartColor = z.infer<typeof DmsCartColorSchema>;

export const S3_CARTS_URL = "https://s3.amazonaws.com/prod.docs.s3/carts/";
export const COMING_SOON_IMAGE = "https://tigongolfcarts.com/wp-content/uploads/2024/11/TIGON-GOLF-CARTS-IMAGES-COMING-SOON.jpg";
export const APPLY_NOW_URL = "https://app.hci.net/appxpress/qualify/rto?n=1&d=1342";
export const PHONE_NUMBER = "1-844-844-6638";
export const PHONE_TEL = "tel:1-844-844-6638";
