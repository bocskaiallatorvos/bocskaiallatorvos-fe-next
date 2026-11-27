import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_NAME } from "@/lib/cms/config";
import { buildMetadata } from "@/lib/seo";

// A jelenleg egyetlen pályázati oldal azonosítója
const PROJECTS = ["ginop-2017-01597"];

export function generateStaticParams() {
  return PROJECTS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildMetadata({
    title: `${SITE_NAME} - Pályázatok`,
    path: `/palyazatok/${slug}`,
  });
}

export default async function PalyazatokPage({
    params,
}: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    if (!PROJECTS.includes(slug)) notFound();

    return (
        <section id="palyazatok" className="py-20 bg-gradient-to-b from-brand to-white mx-auto w-full ">
            <div className="pt-10 mx-auto w-full max-w-[1000px] px-4">
                <div className="relative">
                    <img
                        src="/images/palyazat-ginop-2017-01597.jpg"
                        alt="projekt1"
                        className="w-300 h-auto mx-auto object-cover"
                        decoding="async"
                    />
                </div>

                <div className="mt-6 space-y-2 text-left text-gray-900">
                    <p>
                        <strong>Kedvezményezett neve: </strong>
                        <span className="text-green-600 italic">
                            Fekete Farm Szolgáltató Korlátolt Felelősségű Társaság
                        </span>
                    </p>

                    <p>
                        <strong>Projekt címe: </strong>
                        <span className="text-green-600 italic">
                            „Bocskai Állategészségügyi Centrum létrehozása”
                        </span>
                    </p>

                    <p>
                        <strong>A feltételesen vissza nem térítendő támogatás összege: </strong>
                        <span className="text-green-600 italic">15 661 696 Ft</span>
                    </p>

                    <p>
                        <strong>A projekt összköltsége: </strong>
                        <span className="text-green-600 italic">52 205 656 Ft</span>
                    </p>

                    <p>
                        <strong>Támogatás mértéke: </strong>
                        <span className="text-green-600 italic">30 %</span>
                    </p>

                    <p>
                        <strong>Projekt azonosító száma: </strong>
                        <span className="text-green-600 italic">
                            GINOP-1.2.3-8-3-4-16-2017-01597
                        </span>
                    </p>

                    <p className="mt-4 font-semibold">Projekt tartalmának bemutatása:</p>
                    <p>
                        A Fekete Farm Kft. a GINOP-1.2.3-8-3-4-16-2017-01597 azonosítószámú és
                        „Bocskai Állategészségügyi Centrum létrehozása” című pályázati
                        programját a 4241 Bocskaikert, Debreceni út 25. szám alatt található
                        telephelyén valósítja meg.
                    </p>
                    <p>
                        A 15 661 696 forint európai uniós támogatás segítségével a projekt
                        keretében sor kerül Állatorvosi rendelő és állatkozmetika építésére,
                        terület előkészítésére, hőlég sterilizátor 57 literes, autokláv asztali
                        24 L, asztali centrifuga 6x15ml, kisállat mérleg 0-250kg/10dkg, Firefly
                        Vet wireless video otoscop szett, mikroszkóp DA2-180M, Keeler
                        állatorvosi otoscop-ophtalmoscop szett, Kentamed 1e 150W elektrokauter,
                        Imec 8 vet monitor, KRUUSE MODUFLEX ACCESS2, Lab Analyse Stat
                        biokémiai automata, DC-30 ultrahang készülék, Depurator UDS-E LED,
                        BC-2800Vet haematológiai automata, Trend elektromos műtőasztal,
                        gyorsrögzítőkkel, HEDO hidraulikus vizsgálóasztal, Starled LED3 NX plus
                        műtőlámpa és Kruuse Easy Lift vizsgáló-műtőasztal beszerzésére.
                    </p>
                    <p>
                        A projekt támogatásának köszönhetően az új eszközök segítségével a
                        vállalkozás meglévő szolgáltatás-kínálata bővül, a versenyképessége
                        nő. A vállalati infrastruktúra, az eszközellátottság minősége és
                        megfelelősége is javul.
                    </p>
                    <p>A projekt a Széchenyi 2020 program keretében valósult meg.</p>
                    <p>
                        <strong>Fizikai befejezésének dátuma:</strong> <strong>2019.12.13</strong>
                    </p>
                </div>
            </div>

        </section>
    );
}