import { Router } from "express";
import { z } from "zod";
import storage from "./storage";
import { insertVehicleSchema, contactFormSchema } from "@shared/schema";
import { sendContactEmail } from "./email";
import {
  fetchCarts,
  fetchCartById,
  fetchStores,
  fetchCartModels,
  fetchCartColors,
  fetchBrands,
  buildSlugMap,
} from "./dms-proxy";

const router = Router();

// Vehicle routes
router.get("/api/vehicles", async (req, res) => {
  try {
    const { brand, category } = req.query;
    let vehicles = await storage.getVehicles();
    
    if (brand && typeof brand === "string") {
      vehicles = vehicles.filter(v => v.brand === brand);
    }
    
    if (category && typeof category === "string") {
      vehicles = vehicles.filter(v => v.category === category);
    }
    
    res.json(vehicles);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch vehicles" });
  }
});

router.get("/api/vehicles/:id", async (req, res) => {
  try {
    const vehicle = await storage.getVehicleById(req.params.id);
    if (!vehicle) {
      return res.status(404).json({ error: "Vehicle not found" });
    }
    res.json(vehicle);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch vehicle" });
  }
});

router.get("/api/vehicles/brand/:brand", async (req, res) => {
  try {
    const { brand } = req.params;
    const vehicles = await storage.getVehiclesByBrand(brand);
    res.json(vehicles);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch vehicles by brand" });
  }
});

router.post("/api/vehicles", async (req, res) => {
  try {
    const validatedData = insertVehicleSchema.parse(req.body);
    const vehicle = await storage.createVehicle(validatedData);
    res.status(201).json(vehicle);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid vehicle data", details: error.errors });
    }
    res.status(500).json({ error: "Failed to create vehicle" });
  }
});

router.put("/api/vehicles/:id", async (req, res) => {
  try {
    const validatedData = insertVehicleSchema.partial().parse(req.body);
    const vehicle = await storage.updateVehicle(req.params.id, validatedData);
    
    if (!vehicle) {
      return res.status(404).json({ error: "Vehicle not found" });
    }
    
    res.json(vehicle);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid vehicle data", details: error.errors });
    }
    res.status(500).json({ error: "Failed to update vehicle" });
  }
});

router.delete("/api/vehicles/:id", async (req, res) => {
  try {
    const deleted = await storage.deleteVehicle(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Vehicle not found" });
    }
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete vehicle" });
  }
});

// Contact form route
router.post("/api/contact", async (req, res) => {
  try {
    const validatedData = contactFormSchema.parse(req.body);
    
    // Send email with contact form data
    const emailSent = await sendContactEmail(validatedData);
    
    if (!emailSent) {
      return res.status(500).json({ 
        error: "Failed to send email. Please try again or contact us directly." 
      });
    }

    // Store the contact form data (optional)
    const success = await storage.submitContactForm(validatedData);
    
    res.json({ 
      success: true, 
      message: "Contact form submitted successfully. We'll get back to you soon!" 
    });
  } catch (error) {
    console.error('Contact form error:', error);
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: "Invalid form data", details: error.errors });
    }
    res.status(500).json({ error: "Failed to submit contact form" });
  }
});

// ============================================
// DMS Live Inventory API Routes
// ============================================

router.get("/api/dms/carts", async (req, res) => {
  try {
    const {
      pageNumber, pageSize, searchText, priceSortASC,
      isNew, isUsed, isElectric, isGas, isStreetLegal, isLifted,
      makes, models, colors, seats, driveTrain, storeIds,
    } = req.query;

    const params: any = {};
    if (pageNumber) params.pageNumber = parseInt(pageNumber as string);
    if (pageSize) params.pageSize = parseInt(pageSize as string);
    if (searchText) params.searchText = searchText as string;
    if (priceSortASC !== undefined) params.priceSortASC = priceSortASC === "true";
    if (isNew !== undefined) params.isNew = isNew === "true";
    if (isUsed !== undefined) params.isUsed = isUsed === "true";
    if (isElectric !== undefined) params.isElectric = isElectric === "true";
    if (isGas !== undefined) params.isGas = isGas === "true";
    if (isStreetLegal !== undefined) params.isStreetLegal = isStreetLegal === "true";
    if (isLifted !== undefined) params.isLifted = isLifted === "true";
    if (makes) params.makes = (makes as string).split(",");
    if (models) params.models = (models as string).split(",");
    if (colors) params.colors = (colors as string).split(",");
    if (seats) params.seats = (seats as string).split(",");
    if (driveTrain) params.driveTrain = (driveTrain as string).split(",");
    if (storeIds) params.storeIds = (storeIds as string).split(",");

    const result = await fetchCarts(params);
    res.json(result);
  } catch (error) {
    console.error("DMS carts error:", error);
    res.status(500).json({ error: "Failed to fetch live inventory" });
  }
});

router.get("/api/dms/cart/:id", async (req, res) => {
  try {
    const cart = await fetchCartById(req.params.id);
    if (!cart) {
      return res.status(404).json({ error: "Cart not found" });
    }
    res.json(cart);
  } catch (error) {
    console.error("DMS cart detail error:", error);
    res.status(500).json({ error: "Failed to fetch cart details" });
  }
});

router.get("/api/dms/stores", async (_req, res) => {
  try {
    const stores = await fetchStores();
    res.json(stores);
  } catch (error) {
    console.error("DMS stores error:", error);
    res.status(500).json({ error: "Failed to fetch stores" });
  }
});

router.post("/api/dms/cart-models", async (req, res) => {
  try {
    const { makeKeys } = req.body;
    const models = await fetchCartModels(makeKeys || []);
    res.json(models);
  } catch (error) {
    console.error("DMS models error:", error);
    res.status(500).json({ error: "Failed to fetch models" });
  }
});

router.post("/api/dms/cart-colors", async (req, res) => {
  try {
    const { makeKeys } = req.body;
    const colors = await fetchCartColors(makeKeys || []);
    res.json(colors);
  } catch (error) {
    console.error("DMS colors error:", error);
    res.status(500).json({ error: "Failed to fetch colors" });
  }
});

router.get("/api/dms/brands", async (_req, res) => {
  try {
    const brands = await fetchBrands();
    res.json(brands);
  } catch (error) {
    console.error("DMS brands error:", error);
    res.status(500).json({ error: "Failed to fetch brands" });
  }
});

router.get("/api/dms/slug-map", async (_req, res) => {
  try {
    const slugMap = await buildSlugMap();
    res.json(slugMap);
  } catch (error) {
    console.error("DMS slug-map error:", error);
    res.status(500).json({ error: "Failed to build slug map" });
  }
});

// SEO Routes - Dynamic sitemap.xml with DMS inventory
router.get('/sitemap.xml', async (req, res) => {
  try {
    const fs = await import('fs');
    const path = await import('path');
    const staticSitemap = fs.readFileSync(path.join(process.cwd(), 'client/public/sitemap.xml'), 'utf-8');
    const trimmed = staticSitemap.replace(/<\/urlset>\s*$/, '');

    const slugMap = await buildSlugMap();
    const today = new Date().toISOString().split('T')[0];
    const slugEntries = Object.keys(slugMap.slugToId).map(slug =>
      `  <url>\n    <loc>https://renttoowngolfcarts.com/golfcart/${slug}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>0.8</priority>\n  </url>`
    ).join('\n');

    const dynamicSitemap = `${trimmed}\n  <!-- Live DMS Inventory (${Object.keys(slugMap.slugToId).length} carts) -->\n${slugEntries}\n\n</urlset>`;

    res.set('Content-Type', 'application/xml');
    res.set('Cache-Control', 'public, max-age=3600');
    res.send(dynamicSitemap);
  } catch (error) {
    console.error("Sitemap generation error:", error);
    res.set('Content-Type', 'application/xml');
    res.sendFile('sitemap.xml', { root: 'client/public' });
  }
});

router.get('/robots.txt', (req, res) => {
  res.set('Content-Type', 'text/plain');
  res.sendFile('robots.txt', { root: 'client/public' });
});

export default router;
