import type { Metadata } from "next";
import Pagination from "@/components/Pagination";
import ServiceCard from "@/components/services/ServiceCard";
import { getServicesPage } from "@/lib/cms";
import { cmsPageMetadata } from "@/lib/seo";

export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return cmsPageMetadata("szolgaltatasok", "/szolgaltatasok");
}

export default async function ServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page } = await searchParams;
  const { items, total, totalPages, currentPage } = await getServicesPage(
    Number(page) || 1,
  );

  return (
    <section
      id="servicesList"
      className="py-20 bg-gradient-to-b from-brand to-white"
    >
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl font-bold text-brandHeaderColor mb-8 text-center">
            Állatorvosi szolgáltatások
          </h1>
          <p className="text-xl sm:text-2xl text-brandColor max-w-3xl mx-auto leading-relaxed">
            Szakszerű egészségügyi ellátás kedvence számára
          </p>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-brandHeaderColor">
              Jelenleg nincsenek elérhető szolgáltatások.
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {items.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  page={currentPage}
                />
              ))}
            </div>

            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                basePath="/szolgaltatasok"
              />
            )}

            <div className="mt-12 text-center">
              <p className="text-brandHeaderColor">
                Összesen{" "}
                <span className="font-semibold text-brandColor">{total}</span>{" "}
                szolgáltatás
              </p>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
