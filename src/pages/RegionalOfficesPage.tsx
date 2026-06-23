import { useState } from 'react';
import { MapPin, Phone, Mail, User, ExternalLink } from 'lucide-react';
import Layout from '../layouts/Layout';
import PageHero from '../components/PageHero';
import GoogleMap from '../components/GoogleMap';

const offices = [
  {
    region: 'Greater Accra Regional Office',
    contact: 'Mr. K. Owusu',
    phone: '+233 302 111 222',
    email: 'accra@dfi.gov.gh',
    address: 'Ministries, Accra',
    mapQuery: 'Department of Factories Inspectorate Accra Ghana',
  },
  {
    region: 'Ashanti Regional Office',
    contact: 'Mrs. A. Mensah',
    phone: '+233 322 333 444',
    email: 'kumasi@dfi.gov.gh',
    address: 'Adum, Kumasi, Ghana',
    mapQuery: 'Adum Kumasi Ghana Ministry of Employment',
  },
  {
    region: 'Western Regional Office',
    contact: 'Mr. E. Acheampong',
    phone: '+233 312 555 666',
    email: 'sekondi@dfi.gov.gh',
    address: 'Sekondi-Takoradi, Western Region',
    mapQuery: 'Sekondi Takoradi Western Region Ghana',
  },
  {
    region: 'Eastern Regional Office',
    contact: 'Mrs. P. Adjei',
    phone: '+233 342 777 888',
    email: 'koforidua@dfi.gov.gh',
    address: 'Koforidua, Eastern Region',
    mapQuery: 'Koforidua Eastern Region Ghana',
  },
  {
    region: 'Northern Regional Office',
    contact: 'Mr. I. Mahama',
    phone: '+233 372 999 111',
    email: 'tamale@dfi.gov.gh',
    address: 'Tamale, Northern Region',
    mapQuery: 'Tamale Northern Region Ghana',
  },
  {
    region: 'Central Regional Office',
    contact: 'Mrs. G. Baah',
    phone: '+233 332 222 333',
    email: 'capecoast@dfi.gov.gh',
    address: 'Cape Coast, Central Region',
    mapQuery: 'Cape Coast Central Region Ghana',
  },
];

export default function RegionalOfficesPage() {
  const [selected, setSelected] = useState(0);
  const active = offices[selected];

  return (
    <Layout>
      <PageHero
        breadcrumb="Home / Regional Offices"
        title="Regional Offices"
        subtitle="Find contact details and locations for DFI offices across all regions of Ghana."
      />

      <section className="w-full max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-10 py-12">
        {/* Interactive map */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
            <h2 className="font-display font-bold text-navy-900 text-lg">
              <MapPin size={18} className="inline text-green-600 mr-2 -mt-0.5" />
              {active.region}
            </h2>
            <a
              href={`https://www.google.com/maps/search/${encodeURIComponent(active.mapQuery)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-green-700 font-bold text-[12.5px] hover:text-green-600 transition-colors"
            >
              Open in Google Maps <ExternalLink size={13} />
            </a>
          </div>
          <GoogleMap
            query={active.mapQuery}
            height="380px"
            zoom={14}
            title={active.region}
          />
        </div>

        {/* Region selector tabs — scrollable on mobile */}
        <div className="flex gap-2 overflow-x-auto scrollbar-thin pb-1 mb-6">
          {offices.map((o, i) => (
            <button
              key={o.region}
              onClick={() => setSelected(i)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-[12.5px] font-semibold whitespace-nowrap transition-colors shrink-0 border ${
                selected === i
                  ? 'bg-navy-950 text-white border-navy-950'
                  : 'bg-white text-navy-800 border-navy-900/15 hover:border-navy-900/30'
              }`}
            >
              <MapPin size={13} className={selected === i ? 'text-green-400' : 'text-navy-700/40'} />
              {o.region.replace(' Regional Office', '').replace(' Greater Accra', 'Greater Accra')}
            </button>
          ))}
        </div>

        {/* Office cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {offices.map((o, i) => (
            <div
              key={o.region}
              onClick={() => setSelected(i)}
              className={`bg-white border-2 rounded-2xl p-6 cursor-pointer transition-all hover:shadow-card-hover ${
                selected === i ? 'border-green-600 shadow-card' : 'border-navy-900/[0.07]'
              }`}
            >
              <h3 className="font-display font-bold text-navy-900 text-[14.5px] mb-4 flex items-center gap-2">
                <MapPin size={16} className="text-green-600 shrink-0" /> {o.region}
              </h3>
              <div className="space-y-2.5 text-[13px] text-navy-700/80">
                <p className="flex items-center gap-2.5"><User size={14} className="text-navy-700/40 shrink-0" /> {o.contact}</p>
                <a href={`tel:${o.phone.replace(/\s/g,'')}`} className="flex items-center gap-2.5 hover:text-green-700 transition-colors">
                  <Phone size={14} className="text-navy-700/40 shrink-0" /> {o.phone}
                </a>
                <a href={`mailto:${o.email}`} className="flex items-center gap-2.5 hover:text-green-700 transition-colors">
                  <Mail size={14} className="text-navy-700/40 shrink-0" /> {o.email}
                </a>
                <p className="flex items-start gap-2.5 text-navy-700/55">
                  <MapPin size={14} className="text-navy-700/30 shrink-0 mt-0.5" /> {o.address}
                </p>
              </div>
              {selected === i && (
                <div className="mt-4 pt-4 border-t border-green-600/15">
                  <span className="text-green-700 text-[11.5px] font-bold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-500" /> Viewing on map
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
