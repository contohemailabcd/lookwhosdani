/**
 * Fetch geolocation data based on visitor's IP address
 * Uses ipwho.is API to detect IP location automatically
 *
 * @returns Promise with geolocation data (city, region, country, coordinates)
 * @throws Returns empty object if fetch fails
 *
 * @example
 * const geoData = await getGeoData();
 * console.log(geoData.city); // "Jakarta"
 */
export const getGeoData = async (): Promise<{
  ip?: string;
  city?: string;
  region?: string;
  country?: string;
  latitude?: number;
  longitude?: number;
}> => {
  try {
    const response = await fetch("https://ipwho.is/", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    // Check if the API returned success
    if (!data.success) {
      console.warn("GeoIP API returned unsuccessful response:", data);
      return {};
    }

    // Extract and round latitude/longitude to 2 decimal places
    const latitude = data.latitude
      ? Math.round(data.latitude * 100) / 100
      : undefined;
    const longitude = data.longitude
      ? Math.round(data.longitude * 100) / 100
      : undefined;

    return {
      ip: data.ip || undefined,
      city: data.city || undefined,
      region: data.region || undefined,
      country: data.country || undefined,
      latitude,
      longitude,
    };
  } catch (error) {
    console.error("Error fetching GeoIP data:", error);
    return {};
  }
};
