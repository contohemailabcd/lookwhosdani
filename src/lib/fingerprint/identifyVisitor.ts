import * as FingerprintJS from "@fingerprintjs/fingerprintjs";
import type { Agent } from "@fingerprintjs/fingerprintjs";
import { UAParser } from "ua-parser-js";
import { supabase } from "@/lib/supabase-client";
import { getNowJakarta } from "@/lib/utility/time";
import { getGeoData } from "@/lib/geoip";

let fpPromise: Promise<Agent> | null = null;

/**
 * Initialize FingerprintJS agent (lazy load)
 */
const initFingerprint = async (): Promise<Agent> => {
  if (!fpPromise) {
    fpPromise = FingerprintJS.load();
  }
  return fpPromise;
};

/**
 * Get device and browser information from user agent
 */
const getDeviceInfo = () => {
  const parser = new UAParser();
  const result = parser.getResult();

  return {
    device: result.device.type || "desktop", // 'mobile', 'tablet', atau 'desktop'
    browser: result.browser.name || null,
  };
};

/**
 * Identify visitor and sync with Supabase
 * - Gets unique fingerprint ID using FingerprintJS
 * - Checks if fingerprint already exists in database
 * - Creates new record or updates last visit time
 * - Captures device and browser information
 */
export const identifyVisitor = async (): Promise<string> => {
  try {
    // 1. Initialize FingerprintJS and get fingerprint
    const fp = await initFingerprint();
    const result = await fp.get();
    const fingerprint = result.visitorId;

    // 2. Get device and browser info
    const { device, browser } = getDeviceInfo();

    // 3. Get geolocation data
    const geoData = await getGeoData();

    // 4. Prepare geo info
    const geoInfo = {
      ip_address: geoData.ip || null,
      country: geoData.country || null,
      region: geoData.region || null,
      rounded_lat: geoData.latitude || null,
      rounded_lon: geoData.longitude || null,
    };

    // 3. Check if fingerprint already exists
    const { data: existingVisitor, error: fetchError } = await supabase
      .from("visitors")
      .select("id, visit_count")
      .eq("fingerprint", fingerprint)
      .single();

    if (fetchError && fetchError.code !== "PGRST116") {
      // Error other than "no rows found"
      throw new Error(`Database fetch error: ${fetchError.message}`);
    }

    const now = getNowJakarta();

    // 4. If fingerprint exists → update last_visit and visit_count
    if (existingVisitor) {
      const newVisitCount = (existingVisitor.visit_count || 1) + 1;

      const { error: updateError } = await supabase
        .from("visitors")
        .update({
          last_visit: now,
          visit_count: newVisitCount,
          updated_at: now,
          ...geoInfo, // Update geo info setiap kunjungan
        })
        .eq("fingerprint", fingerprint);

      if (updateError) {
        throw new Error(`Update error: ${updateError.message}`);
      }

      console.log(`✓ Visitor updated (visit #${newVisitCount})`);
    } else {
      // 5. If fingerprint doesn't exist → insert new record
      const { error: insertError } = await supabase.from("visitors").insert([
        {
          fingerprint,
          device,
          browser,
          city: geoData.city || null,
          visit_count: 1,
          first_visit: now,
          last_visit: now,
          updated_at: now,
          ...geoInfo, // Spread semua geo data
        },
      ]);

      if (insertError) {
        throw new Error(`Insert error: ${insertError.message}`);
      }

      console.log("✓ New visitor created");
    }

    return fingerprint;
  } catch (error) {
    console.error("identifyVisitor error:", error);
    throw error;
  }
};
