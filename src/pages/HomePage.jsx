import { useEffect, useState } from "react";
import { useVendors } from "../hooks/useVendors.js";
import { subscribeToSpecial } from "../services/vendors.js";
import VendorCard from "../components/VendorCard.jsx";
import SpecialBanner from "../components/SpecialBanner.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";

function HomePage() {
  const { vendors, loading, error, reload } = useVendors();
  const [specialItem, setSpecialItem] = useState(null);

  useEffect(() => {
    const unsubscribe = subscribeToSpecial(setSpecialItem, (err) =>
      console.error("Special listener error:", err),
    );
    return unsubscribe;
  }, []);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} onRetry={reload} />;

  return (
    <>
      <SpecialBanner
        specialItem={specialItem}
        vendorId={specialItem?.vendorId}
      />
      <section>
        <h2 className="section-title">Today's vendors</h2>
        <div className="vendor-grid">
          {vendors.map((vendor) => (
            <VendorCard key={vendor.id} vendor={vendor} />
          ))}
        </div>
      </section>
    </>
  );
}

export default HomePage;
